/* Những mẫu ĐÃ DỰNG THẬT, gắn vào các ô trong danh mục.
   ---------------------------------------------------------------------------
   Bản thiết kế sinh ra 18 ô t1…t18 với tên và mô tả bịa để lấp chỗ. Bảng này
   ghi đè những ô đã có mẫu thật.

   MỘT BẢNG CHO BA THỨ, cố ý: tên hiển thị, file khách tải về, và ảnh preview
   đều suy ra từ `slug`. Trước đây định tách thành ba bảng riêng, nhưng ba bảng
   thì lệch nhau lúc nào không biết — mà lệch nghĩa là khách xem ảnh mẫu này
   rồi tải về mẫu khác.

   Thêm mẫu mới:
     1. Dựng mã nguồn ở  web/product/giao-dien-web/<slug>/source/
     2. Đóng gói          node web/product/giao-dien-web/tools/dong-goi.mjs <slug>
     3. Chụp ảnh          node web/product/giao-dien-web/tools/anh-preview.mjs <slug>
     4. Thêm mục catalog, quay hoạt động thật với tools/quay-preview.mjs <slug>.
        Manifest tự cấp revision MP4; npm run previews:check trước build.

   Đổi thứ tự hiển thị = đổi mã ô (t1, t2, …). Ô nào không khai ở đây thì giữ
   nguyên nội dung bịa của bản thiết kế. */
import type { LangCode } from '@/generated/data';
import { TEMPLATE_CATEGORIES, type WebCategory } from './template-categories';
import PREVIEW_RECORDINGS from './preview-recordings.json';

export interface TemplateCopy {
  name: string;
  desc: string;
  tags: string[];
}

export interface RealTemplate {
  /** Tên thư mục sản phẩm trong product/giao-dien-web, tên file .zip và tên ảnh .webp. */
  slug: string;
  /** Website niche, shared with the store filters. */
  cat: WebCategory;
  /** Product family; existing templates default to web. */
  previewOnly?: boolean;
  badge?: string;
  group?: 'web' | 'skill-prompt' | 'agent';
  access?: 'free';
  /** Video quay từ chính mẫu giao, chỉ dùng tại cửa hàng. */
  video?: boolean;
  /** Revision for refreshing public demo and preview assets. */
  version?: string;
  specs?: Record<LangCode, string[][]>;
  copy: Record<LangCode, TemplateCopy>;
}

export const REAL_TEMPLATES: Record<string, RealTemplate> = {
  t377: {
    "slug": "monograph-press",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Monograph Press: Calm Charter",
        "desc": "Bản tuyên ngôn phần mềm biên tập tông giấy báo ấm, xanh Phổ và nâu gỉ với thanh trượt máy in chữ đồng SVG chạy finite RAF qua 4 điều khoản hiến chương, thanh tiến độ đọc, bảng so sánh vận hành và xuất bản hiến chương TXT cục bộ.",
        "tags": [
          "Tuyên ngôn biên tập",
          "Máy in chữ SVG",
          "Xuất hiến chương TXT"
        ]
      },
      "en": {
        "name": "Monograph Press: Calm Charter",
        "desc": "A warm newsprint, deep Prussian cobalt and rust ochre editorial manifesto featuring a brass letterpress carriage SVG gliding via finite RAF across four charter clauses, live progress meter, operational comparison table and offline TXT charter export.",
        "tags": [
          "Editorial manifesto",
          "Letterpress rail SVG",
          "TXT charter export"
        ]
      },
      "zh": {
        "name": "Monograph Press：冷静软件宣言",
        "desc": "暖新闻纸、普鲁士蓝与铁锈赭配色编辑风软件宣言页，内置四条款黄铜活字滑架矢量平移动画、阅读进度条、传统与冷静架构对比表及本地 TXT 宣言书导出。",
        "tags": [
          "编辑风宣言",
          "活字滑架矢量",
          "TXT 宣言导出"
        ]
      }
    },
    "access": "free"
  },
  t378: {
    "slug": "draftline-atelier",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Draftline Atelier: Sprint Studio",
        "desc": "Trang giới thiệu studio thiết kế & kỹ thuật sản phẩm tông giấy vẽ sáng, xanh thông và đỏ son với thước đo góc bản vẽ SVG xoay finite RAF qua 4 giai đoạn sprint, bộ ước tính phạm vi & ngân sách cục bộ (Demo only) và xuất brief JSON.",
        "tags": [
          "Studio thiết kế sprint",
          "Thước đo bản vẽ SVG",
          "Ước tính phạm vi JSON"
        ]
      },
      "en": {
        "name": "Draftline Atelier: Sprint Studio",
        "desc": "A daylight drafting vellum, deep spruce pine and signal vermilion product studio showcase featuring a pivoting protractor blueprint SVG across four delivery sprints, local scope and fee calculator (Demo only), client index and JSON brief export.",
        "tags": [
          "Design sprint studio",
          "Protractor blueprint SVG",
          "Scope calculator"
        ]
      },
      "zh": {
        "name": "Draftline Atelier：设计冲刺工作室",
        "desc": "绘图硫酸纸、深云杉绿与信号朱红配色数字产品工作室展示页，内置四阶段旋转量角器蓝图矢量动画、本地冲刺周期与预算估算器、客户案例索引及 JSON 需求导出。",
        "tags": [
          "产品设计工作室",
          "蓝图量角器矢量",
          "周期估算器"
        ]
      }
    }
  },
  t379: {
    "slug": "relayforge-ops",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Relayforge Ops: Pipeline Console",
        "desc": "Bảng điều khiển tự động hoá luồng sự kiện tông đêm obsidian, vàng cúc và xanh ngọc với sơ đồ 4 nút xử lý SVG chạy finite RAF, khung YAML khai báo tự cập nhật theo từng nút, bảng giá 3 gói chuyển Tháng/Năm (-20%) và tải file YAML cục bộ.",
        "tags": [
          "Tự động hoá sự kiện",
          "Đường ống 4 nút SVG",
          "Xem YAML & đổi giá"
        ]
      },
      "en": {
        "name": "Relayforge Ops: Pipeline Console",
        "desc": "An obsidian mahogany, warm marigold and electric cyan workflow orchestration showcase featuring a four-node SVG packet pipeline driven by finite RAF, live declarative YAML viewer, reliability FAQ, Monthly/Annual pricing switcher and local YAML export.",
        "tags": [
          "Workflow automation",
          "Packet pipeline SVG",
          "Live YAML & pricing"
        ]
      },
      "zh": {
        "name": "Relayforge Ops：确定性自动化控制台",
        "desc": "黑曜石暗夜、金盏琥珀与电光青配色工作流自动化展示页，内置四节点事件总线令牌矢量动画、实时联动声明式 YAML 预览、可靠性说明、月付/年付切换定价及本地 YAML 导出。",
        "tags": [
          "工作流自动化",
          "四节点总线矢量",
          "YAML 与定价切换"
        ]
      }
    }
  },
  t374: {
    "slug": "sunwell-foundry",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Sunwell Foundry: Daylight Studio",
        "desc": "Hồ sơ kiến trúc ánh sáng tự nhiên tông đá travertine sáng, xanh biển sâu và đất nung với mặt cắt giếng trời lăng kính SVG chạy finite RAF qua 4 công trình, bộ tính độ rọi mặt trời cục bộ (Demo only), 3 trụ cột vật liệu và xuất hồ sơ nghiên cứu TXT.",
        "tags": [
          "Kiến trúc ánh sáng",
          "Giếng trời SVG",
          "Tính độ rọi mặt trời"
        ]
      },
      "en": {
        "name": "Sunwell Foundry: Daylight Studio",
        "desc": "A warm travertine, deep pelagic teal and terracotta architectural daylight studio featuring an animated skylight prism SVG across four commissions, local solar-altitude and glazing calculator (Demo only), discipline specs and offline TXT study brief export.",
        "tags": [
          "Daylight architecture",
          "Skylight prism SVG",
          "Solar estimator"
        ]
      },
      "zh": {
        "name": "Sunwell Foundry：采光建筑事务所",
        "desc": "暖洞石、深海青与赤陶配色建筑采光作品集，内置四座展馆天窗棱镜剖面矢量平移动画、本地太阳高度角与玻璃透光估算器、三项工艺指标及离线 TXT 研究简报导出。",
        "tags": [
          "采光建筑",
          "天窗棱镜矢量",
          "照度估算器"
        ]
      }
    },
    "access": "free"
  },
  t375: {
    "slug": "aeris-plenum",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Aeris Plenum: Laminar Purifier",
        "desc": "Hồ sơ kỹ thuật máy lọc khí dòng tầng êm ái tông đá phiến đêm, bạc hà băng và đồng ấm với mặt cắt buồng lọc SVG chạy finite RAF qua 4 mức ồn, bảng số lần trao đổi khí ACH tự tính theo 4 diện tích phòng và xuất thông số JSON cục bộ.",
        "tags": [
          "Máy lọc khí dòng tầng",
          "Buồng lọc SVG",
          "Bảng tính ACH phòng"
        ]
      },
      "en": {
        "name": "Aeris Plenum: Laminar Purifier",
        "desc": "A deep alpine slate, glacial mint and warm copper clean-air engineering showcase featuring an animated laminar chamber cross-section SVG across four acoustic stages, live room ACH turnover table, three-stage filtration stack and local JSON specification export.",
        "tags": [
          "Laminar air purifier",
          "Chamber diagram SVG",
          "Live room ACH table"
        ]
      },
      "zh": {
        "name": "Aeris Plenum：层流静音空气净化",
        "desc": "深高山石板、冰薄荷与暖铜配色洁净空气工程展示页，内置四档声学风速层流腔体剖面矢量动画、四类房型换气次数实时联动表、三级滤芯结构及本地 JSON 规格表导出。",
        "tags": [
          "静音净化器",
          "层流剖面矢量",
          "房间换气计算表"
        ]
      }
    }
  },
  t376: {
    "slug": "verbena-apothecary",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Verbena Apothecary: Refill Store",
        "desc": "Cửa hàng thảo mộc chiết xuất thủ công tông thạch cao ấm, xanh ô-liu rừng, hổ phách và mận với kệ 4 lọ tinh chất SVG chạy finite RAF, nút đổi dung tích 50 ml / 100 ml tự cập nhật giá & lượng thủy tinh tiết kiệm, khay mẫu cục bộ và xuất danh mục TXT.",
        "tags": [
          "Cửa hàng thảo mộc",
          "Kệ tinh chất SVG",
          "Đổi dung tích refill"
        ]
      },
      "en": {
        "name": "Verbena Apothecary: Refill Store",
        "desc": "A warm alabaster clay, botanical olive, pressed amber and plum editorial storefront featuring an animated four-flacon SVG shelf, live 50 ml / 100 ml refill pricing toggle, browser-local sample tray counter, harvest provenance and offline TXT sample list export.",
        "tags": [
          "Botanical storefront",
          "Four-flacon SVG",
          "Refill size switcher"
        ]
      },
      "zh": {
        "name": "Verbena Apothecary：草本补充装商店",
        "desc": "暖雪花石膏、植物橄榄绿、琥珀与梅紫配色手工草本商店模板，内置四瓶精油陈列架矢量动画、50 ml / 100 ml 补充装实时计价切换、本地试用托盘计数及离线 TXT 清单导出。",
        "tags": [
          "草本电商",
          "精油瓶矢量架",
          "补充装容量切换"
        ]
      }
    }
  },
  t371: {
    "slug": "wayfarer-ledger",
    "cat": "entertainment",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Wayfarer Ledger: Slow Rail Atlas",
        "desc": "Sổ tay hành trình đường sắt chậm tông xanh lam đêm, cam đèn lồng và xanh bạc hà với bản đồ địa hình SVG 4 tuyến chạy finite RAF, bộ chọn lịch trình 3/5/7 ngày tự cập nhật chặng dừng, ô ghi chú lộ trình và xuất sổ hành trình TXT cục bộ. Không kèm API đặt vé trực tiếp.",
        "tags": [
          "Lập hành trình đường sắt",
          "Bản đồ tuyến SVG",
          "Xuất sổ TXT"
        ]
      },
      "en": {
        "name": "Wayfarer Ledger: Slow Rail Atlas",
        "desc": "A nocturnal ultramarine, lantern apricot and seafoam mint slow-travel route planner featuring an animated topographic rail map SVG across four scenic corridors, interactive 3/5/7 day itinerary switcher, local trip prompt scratchpad and offline TXT route ledger export. Static showcase; no live booking API.",
        "tags": [
          "Slow rail planner",
          "Topographic route SVG",
          "TXT ledger export"
        ]
      },
      "zh": {
        "name": "Wayfarer Ledger：慢旅铁路手账",
        "desc": "暮蓝、灯笼杏橙与海沫薄荷配色慢节奏铁路与海渡行程规划页，内置四条景观走廊拓扑矢量地图平移动画、3/5/7 天行程天数切换、本地旅行草稿区及离线 TXT 行程单导出。纯静态模板，不含实时订票接口。",
        "tags": [
          "铁路行程规划",
          "拓扑航线矢量",
          "TXT 行程导出"
        ]
      }
    },
    "access": "free"
  },
  t372: {
    "slug": "gridpress-studio",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Gridpress Studio: Proof Wall",
        "desc": "Bảng duyệt chiến dịch mạng xã hội phong cách xưởng in tông giấy lưu trữ sáng, xanh coban và đỏ son với tường 6 khung mẫu SVG có kính ngắm chạy finite RAF, nút chuyển tỷ lệ 1:1 / 4:5 / 16:9 tự cập nhật bảng lịch đăng và xuất brief chiến dịch JSON cục bộ.",
        "tags": [
          "Tường duyệt 6 khung SVG",
          "Đổi tỷ lệ 1:1 / 4:5 / 16:9",
          "Xuất brief JSON"
        ]
      },
      "en": {
        "name": "Gridpress Studio: Proof Wall",
        "desc": "A daylight archival chalk, editorial cobalt and vermilion social campaign showcase featuring an animated six-tile SVG proof wall with finite RAF loupe tracking, live 1:1 / 4:5 / 16:9 aspect-ratio switcher updating export specs in real time, grid principles and local JSON campaign brief export.",
        "tags": [
          "Six-tile proof wall",
          "Aspect-ratio switcher",
          "JSON brief export"
        ]
      },
      "zh": {
        "name": "Gridpress Studio：社媒印样墙",
        "desc": "档案纸白、编辑钴蓝与朱红配色社交媒体视觉系统展示页，内置六宫格印样矢量墙与平滑取景框动画、1:1 / 4:5 / 16:9 比例实时切换联动排期表、网格规范及本地 JSON 方案导出。纯静态模板。",
        "tags": [
          "六格印样墙",
          "画幅比例切换",
          "JSON 方案导出"
        ]
      }
    }
  },
  t373: {
    "slug": "aegis-mesh",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Aegis Mesh: Dual-Hop Relay",
        "desc": "Trang giới thiệu mạng chuyển tiếp mã hoá không lưu nhật ký tông than chì obsidian, đồng champagne và ngọc lục bảo với khiên lục giác SVG 4 nút chạy finite RAF, trình mô phỏng thuật toán mã hoá kèm thước đo độ bền và xuất file cấu hình WireGuard mẫu cục bộ.",
        "tags": [
          "Mạng chuyển tiếp VPN",
          "Khiên lục giác SVG",
          "Xuất cấu hình mẫu"
        ]
      },
      "en": {
        "name": "Aegis Mesh: Dual-Hop Relay",
        "desc": "An obsidian graphite, burnished champagne brass and emerald zero-log VPN mesh showcase featuring a hexagonal cryptographic shield and four-region relay lattice SVG driven by finite RAF, local cipher and dual-hop latency simulator, audit guarantees and downloadable WireGuard-format sample profile.",
        "tags": [
          "Zero-log VPN mesh",
          "Cryptographic SVG",
          "Sample config export"
        ]
      },
      "zh": {
        "name": "Aegis Mesh：双跳加密中继网络",
        "desc": "黑曜石石墨、香槟黄铜与验证祖母绿配色零日志中继网络展示页，内置六边形加密盾牌与四节点矢量拓扑环动画、本地加密套件与延迟模拟器、审计声明及 WireGuard 示例配置文件本地导出。",
        "tags": [
          "零日志中继",
          "六边形加密矢量",
          "配置文件导出"
        ]
      }
    }
  },
  t368: {
    "slug": "barometer-bay",
    "cat": "education",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Barometer Bay: Weather Atlas",
        "desc": "Bảng quan trắc khí tượng ven biển tông cát hải đồ sáng, xanh hải quân và hổ phách với biểu đồ đường áp suất 6 ngày SVG chạy finite RAF qua 4 trạm khí tượng, nút đổi đơn vị °C/°F toàn trang, bảng tổng hợp 6 ngày và xuất bản tin TXT cục bộ. Không kèm API thời tiết trực tiếp.",
        "tags": [
          "Khí tượng hải đồ",
          "Biểu đồ áp suất SVG",
          "Chuyển đổi °C/°F"
        ]
      },
      "en": {
        "name": "Barometer Bay: Weather Atlas",
        "desc": "A daylight coastal sand ivory, marine navy and amber meteorological observatory featuring an animated six-day barometric pressure spline SVG across four harbour stations, live °C / °F conversion, synoptic forecast ledger and local TXT bulletin export. Static showcase; no live weather feed.",
        "tags": [
          "Weather observatory",
          "Pressure spline SVG",
          "Unit switcher"
        ]
      },
      "zh": {
        "name": "Barometer Bay：海岸气象观测站",
        "desc": "海图沙白、海军蓝与琥珀配色海岸气象观测面板，内置四座港口观测站六日气压曲线矢量动画、全页摄氏/华氏实时换算、天气预报总表及本地 TXT 简报导出。纯静态模板，不含实时气象接口。",
        "tags": [
          "气象仪表板",
          "气压曲线矢量",
          "温标切换"
        ]
      }
    },
    "access": "free"
  },
  t369: {
    "slug": "foliodeck-stage",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Foliodeck Stage: Pitch Studio",
        "desc": "Sân khấu trình chiếu pitch deck biên tập tông xanh rừng vân sam đậm, vàng giấy da và xanh ngọc với 5 trang slide tương tác chạy SVG đèn lồng phối cảnh bằng finite RAF, hỗ trợ phím mũi tên, thanh tiến độ, gợi ý diễn giả và khung ghi chú xuất kịch bản Markdown cục bộ.",
        "tags": [
          "Trình chiếu pitch deck",
          "Slide tương tác SVG",
          "Xuất kịch bản MD"
        ]
      },
      "en": {
        "name": "Foliodeck Stage: Pitch Studio",
        "desc": "A deep spruce forest, parchment gold and sage mint keynote presentation showcase featuring five interactive slides with finite SVG lantern motion, keyboard arrow support, live speaker pacing cues, progress bar and local Markdown script export. Static offline bundle.",
        "tags": [
          "Pitch deck studio",
          "Interactive slides",
          "Markdown script"
        ]
      },
      "zh": {
        "name": "Foliodeck Stage：编辑风路演舞台",
        "desc": "深云杉绿、羊皮金与薄荷绿配色在线路演演示模板，内置五页可交互幻灯片与几何灯笼矢量动画、方向键翻页、演讲计时提示、本地笔记区及 Markdown 演讲稿导出。纯静态离线可用。",
        "tags": [
          "路演幻灯片",
          "交互演示舞台",
          "Markdown 讲稿"
        ]
      }
    }
  },
  t370: {
    "slug": "kinetix-gantry",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Kinetix Gantry: Robotics Cell",
        "desc": "Trang kỹ thuật tự động hoá công nghiệp tông bê tông sáng, than thép, đỏ son và xanh coban với cánh tay robot 2 khớp nối động học SVG xoay finite RAF qua 4 chế độ trạm, bộ ước tính chu kỳ theo tải trọng & tầm với và xuất cấu hình trạm JSON cục bộ. Không kèm điều khiển PLC.",
        "tags": [
          "Cánh tay robot SVG",
          "Trạm tự động hoá",
          "Xuất thông số JSON"
        ]
      },
      "en": {
        "name": "Kinetix Gantry: Robotics Cell",
        "desc": "A daylight industrial putty, gunmetal charcoal, vermilion and steel cobalt robotics showcase featuring an articulated two-joint kinematic SVG arm across four workcell presets, local payload-and-reach cycle estimator, modular cell specs and live JSON specification export. Static demo; no PLC telemetry.",
        "tags": [
          "Kinematic arm SVG",
          "Workcell robotics",
          "JSON spec export"
        ]
      },
      "zh": {
        "name": "Kinetix Gantry：工业机械臂单元",
        "desc": "工业混凝土灰、枪铁黑、朱红与钴蓝配色自动化工程展示页，内置双关节联动矢量机械臂四工况切换动画、负载与臂展节拍估算器及本地 JSON 工站规格导出。纯静态演示，不含 PLC 通信。",
        "tags": [
          "机械臂矢量",
          "工业自动化",
          "JSON 规格导出"
        ]
      }
    }
  },
  t365: {
    "slug": "caliper-wrist",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Caliper Wrist: Biometric Pod",
        "desc": "Trang giới thiệu vòng đeo tay sinh trắc học không màn hình tông sứ linen sáng, đất nung và xanh khuynh diệp với mặt cảm biến quang học SVG xoay 4 kênh đo bằng RAF hữu hạn, bộ mô phỏng chỉ số sẵn sàng bằng 2 thanh trượt và xuất phiếu thông số TXT cục bộ. Không kèm kết nối Bluetooth hay thiết bị y tế.",
        "tags": [
          "Vòng đeo sinh trắc",
          "Cảm biến quang SVG",
          "Mô phỏng hồi phục"
        ]
      },
      "en": {
        "name": "Caliper Wrist: Biometric Pod",
        "desc": "A daylight porcelain linen, terracotta clay and eucalyptus green hardware showcase featuring a rotating four-channel optical sensor dial SVG, dual-slider readiness simulator, three-layer hardware breakdown and local TXT spec card export. Static template; not a medical device.",
        "tags": [
          "Biometric band",
          "Optical dial SVG",
          "Readiness simulator"
        ]
      },
      "zh": {
        "name": "Caliper Wrist：无屏光学腕带",
        "desc": "暖瓷亚麻、赤陶与桉树绿配色无屏生物传感腕带展示页，内置四通道光学传感表盘矢量旋转动画、双滑块每日恢复度模拟器及本地 TXT 规格卡导出。纯静态演示，非医疗设备。",
        "tags": [
          "智能穿戴",
          "光学表盘矢量",
          "恢复度模拟"
        ]
      }
    },
    "access": "free"
  },
  t366: {
    "slug": "meridian-talent",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Meridian Talent: Hiring Conduit",
        "desc": "Nền tảng tuyển dụng có cấu trúc tông kem thạch cao, tím mận và hổ phách với sơ đồ dải tuyển dụng 4 chặng SVG chạy finite RAF, bảng ước tính giờ phỏng vấn theo số vị trí và cấp bậc, 3 trụ cột đánh giá và xuất hồ sơ tuyển dụng JSON cục bộ. Không kèm máy chủ ATS.",
        "tags": [
          "Quy trình tuyển dụng",
          "Dải conduit SVG",
          "Ước tính lịch phỏng vấn"
        ]
      },
      "en": {
        "name": "Meridian Talent: Hiring Conduit",
        "desc": "A warm alabaster, aubergine plum and amber ochre recruiting workbench featuring an animated four-stage ribbon conduit SVG, live hiring sprint capacity table by open roles and seniority track, rubric pillars and local JSON brief export. Static showcase; no ATS backend.",
        "tags": [
          "Talent pipeline",
          "Ribbon conduit SVG",
          "Sprint estimator"
        ]
      },
      "zh": {
        "name": "Meridian Talent：结构化招聘工作台",
        "desc": "暖雪花石膏、梅紫与琥珀赭配色结构化招聘展示页，内置四阶段丝带管道矢量动画、按岗位数与职级实时估算的面试工时表及本地 JSON 招聘简报导出。纯静态模板，不含 ATS 后台。",
        "tags": [
          "招聘流程",
          "丝带管道矢量",
          "工时估算表"
        ]
      }
    }
  },
  t367: {
    "slug": "courtline-pro",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Courtline Pro: Match Basketball",
        "desc": "Trang giới thiệu bóng thi đấu và thiết bị sân bóng rổ tông đá phiến tối, vàng chanh và đất nung với bản vẽ bóng & cung sân gỗ SVG xoay finite RAF qua 4 phiên bản, bộ chọn mặt sân cập nhật PSI/độ nảy trực tiếp, bảng so sánh thông số và xuất phiếu trang bị đội TXT cục bộ. Không kèm giỏ hàng.",
        "tags": [
          "Thiết bị bóng rổ",
          "Bản vẽ bóng SVG",
          "Chọn mặt sân PSI"
        ]
      },
      "en": {
        "name": "Courtline Pro: Match Basketball",
        "desc": "A midnight pine slate, citron lime and terracotta athletic equipment showcase featuring a rotating four-edition match-ball seam blueprint SVG, interactive court surface and PSI tuner with meter readout, live specification table and local TXT team sheet export. Static showcase; no cart backend.",
        "tags": [
          "Court equipment",
          "Ball blueprint SVG",
          "Surface PSI tuner"
        ]
      },
      "zh": {
        "name": "Courtline Pro：比赛篮球工程展示",
        "desc": "深松石板灰、柠檬黄与赤陶配色篮球装备展示页，内置四款可旋转比赛用球缝线与球场弧线矢量蓝图、按场地切换气压与耐磨仪表的调校面板及本地 TXT 球队装备单导出。纯静态展示，不含购物车。",
        "tags": [
          "篮球装备",
          "球体矢量蓝图",
          "场地气压调校"
        ]
      }
    }
  },
  t362: {
    "slug": "solstice-colophon",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Solstice Colophon: Studio Directory",
        "desc": "Danh bạ liên hệ studio kiến trúc và chỉ dẫn không gian tông đá vôi sáng, nâu đồng và xanh thông với vòm quỹ đạo mặt trời SVG 4 văn phòng (Lisbon, Zurich, Kyoto, Montreal), bảng điều hướng 3 cột khắc chữ dọc SOLSTICE và xuất danh thiếp TXT cục bộ. Mẫu tĩnh minh hoạ, không kèm máy chủ biểu mẫu.",
        "tags": [
          "Danh bạ studio",
          "Vòm mặt trời SVG",
          "Xuất danh thiếp"
        ]
      },
      "en": {
        "name": "Solstice Colophon: Studio Directory",
        "desc": "A daylight limestone, copper sienna and pine studio contact hub featuring an animated four-desk solar-arc SVG horizon, three-pane vertical SOLSTICE colophon directory, practice scopes and local TXT contact card export. Static template; no form backend.",
        "tags": [
          "Studio directory",
          "Solar-arc SVG",
          "Contact card"
        ]
      },
      "zh": {
        "name": "Solstice Colophon：建筑工作室名录",
        "desc": "暖石灰岩、铜褐与松林绿配色工作室联络与尾注页，内置四城办公区太阳弧线矢量环、竖排 SOLSTICE 三栏目录、业务范围及本地 TXT 联系卡导出。纯静态模板，不含表单后台。",
        "tags": [
          "工作室名录",
          "太阳弧矢量",
          "本地联系卡"
        ]
      }
    },
    "access": "free"
  },
  t363: {
    "slug": "maritime-drop",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Maritime Drop: Technical Atelier",
        "desc": "Trang giới thiệu bộ sưu tập áo kỹ thuật chống thấm tông rêu đậm và vàng cúc tín hiệu với sơ đồ cắt may 4 mẫu áo SVG động bao quanh bởi vòng hạt chạy chữ, bảng chọn kích cỡ S–XL cập nhật thông số trực tiếp và xuất phiếu hỏi hàng TXT cục bộ. Không kèm giỏ hàng hay thanh toán.",
        "tags": [
          "Áo kỹ thuật",
          "Vòng chữ ma trận SVG",
          "Bảng size trực tiếp"
        ]
      },
      "en": {
        "name": "Maritime Drop: Technical Atelier",
        "desc": "A deep moss espresso and signal marigold technical garment showcase featuring four switchable flat-pattern SVG plates encircled by a rotating dot-matrix ticker ring, interactive S–XL measurement table highlighting and local TXT enquiry export. Static showcase; no cart backend.",
        "tags": [
          "Technical drop",
          "Dot-matrix ring",
          "Live size table"
        ]
      },
      "zh": {
        "name": "Maritime Drop：机能服饰发布",
        "desc": "深苔藓墨绿与信号金盏花黄配色机能服饰展示页，内置四款可切换立体裁片矢量图与旋转点阵文字环、S–XL 尺码实时高亮对照表及本地 TXT 询单导出。纯静态展示，不含购物车后台。",
        "tags": [
          "机能服饰",
          "点阵环形字",
          "尺码对照表"
        ]
      }
    }
  },
  t364: {
    "slug": "bastion-chronicle",
    "cat": "entertainment",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Bastion Chronicle: Alpine Codex",
        "desc": "Biên niên sử hư cấu lấy cảm hứng tranh khắc gỗ tông ngà băng sáng, đá phiến sắt và ngọc lục bảo với cầu pháo đài SVG động cùng huy chương 5 hồi xoay mượt, hồ sơ địa danh mở rộng, danh sách tiến độ đọc tích hợp và xuất ghi chú cốt truyện TXT cục bộ. Thế giới giả tưởng minh hoạ tĩnh.",
        "tags": [
          "Biên niên sử SVG",
          "Huy chương 5 hồi",
          "Tiến độ đọc"
        ]
      },
      "en": {
        "name": "Bastion Chronicle: Alpine Codex",
        "desc": "A glacier ivory, ironwood slate and heraldic emerald woodcut-inspired codex featuring an animated alpine watchtower SVG and rotating five-act crest medallion, expandable gazetteer folios, interactive reading progress checklist and local TXT lore notes export. Static fictional world showcase.",
        "tags": [
          "Alpine codex",
          "Five-act crest",
          "Reading tracker"
        ]
      },
      "zh": {
        "name": "Bastion Chronicle：冰原要塞编年史",
        "desc": "冰原象牙白、铁木板岩与纹章翠绿配色版画风奇幻编年史页，内置高山哨塔石桥矢量图与五幕旋转纹章、可展开地名档案、阅读进度清单及本地 TXT 设定笔记导出。纯静态虚构世界观展示。",
        "tags": [
          "奇幻编年史",
          "五幕纹章",
          "阅读进度"
        ]
      }
    }
  },
  t359: {
    "slug": "oakhaven-dispatch",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Oakhaven Dispatch: Rail Crew",
        "desc": "Trang điều phối nhân sự đường sắt và hạ tầng tông đá sa thạch sáng và xanh tín hiệu với sơ đồ tuyến 4 phân khu đẳng trục SVG động, bộ ước tính giờ công theo kíp và xuất phiếu gọi kíp TXT cục bộ. Không kèm hệ thống điều độ trực tuyến.",
        "tags": [
          "Điều phối nhân sự",
          "Sơ đồ tuyến SVG",
          "Ước tính ca kíp"
        ]
      },
      "en": {
        "name": "Oakhaven Dispatch: Rail Crew",
        "desc": "A daylight sandstone and forest green rail staffing showcase featuring an animated four-zone isometric SVG corridor map, crew shift estimator table and local TXT callout export. Static template; no live scheduling backend.",
        "tags": [
          "Crew dispatch",
          "Corridor SVG",
          "Shift estimator"
        ]
      },
      "zh": {
        "name": "Oakhaven Dispatch：铁路班组调度",
        "desc": "暖砂岩与铁路信号绿配色基础设施人员调度展示页，内置四分区动态正交线路矢量图、班次工时估算表及本地 TXT 调度单导出。纯静态模板，不含后台调度系统。",
        "tags": [
          "人员调度",
          "线路矢量图",
          "班次估算"
        ]
      }
    },
    "access": "free"
  },
  t360: {
    "slug": "cirrus-passring",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Cirrus PassRing: Guild Orbit",
        "desc": "Danh bạ hội thủ công tông chàm đêm và xanh ngọc bạc hà với vòng quỹ đạo 5 thẻ hội viên SVG xoay elip mượt, bảng giới thiệu từng nghệ nhân, so sánh gói thành viên và xuất thông số thẻ JSON cục bộ. Không kèm đăng nhập hay ví số.",
        "tags": [
          "Vòng thẻ quỹ đạo",
          "Danh bạ hội viên",
          "Xuất thẻ JSON"
        ]
      },
      "en": {
        "name": "Cirrus PassRing: Guild Orbit",
        "desc": "A midnight cobalt and mint jade craft guild directory featuring an animated five-card elliptical orbital SVG ring, live member spotlight, illustrative membership tiers and local JSON pass builder. Static showcase; no login backend.",
        "tags": [
          "Orbital cards",
          "Guild directory",
          "JSON pass"
        ]
      },
      "zh": {
        "name": "Cirrus PassRing：匠人环形名录",
        "desc": "午夜钴蓝与薄荷青配色独立工艺协会名录页，内置五张会员卡椭圆轨道矢量旋转动画、成员焦点栏、会员档位对比及本地 JSON 通行证配置导出。纯静态模板，不含登录后台。",
        "tags": [
          "环形卡片",
          "协会名录",
          "JSON 通行证"
        ]
      }
    }
  },
  t361: {
    "slug": "almanac-twelve",
    "cat": "entertainment",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Almanac Twelve: Year Recap",
        "desc": "Niên giám tổng kết văn hoá tông giấy báo kem và đỏ rượu vang với dải 6 áp phích halftone SVG trượt theo thước thời gian và thanh kéo range, đánh dấu chương yêu thích và xuất danh sách đọc TXT cục bộ. Dữ liệu triển lãm minh hoạ tĩnh.",
        "tags": [
          "Tổng kết năm",
          "Dải halftone SVG",
          "Thước thời gian"
        ]
      },
      "en": {
        "name": "Almanac Twelve: Year Recap",
        "desc": "An archival cream newsprint and claret burgundy cultural year recap featuring an animated six-poster halftone SVG strip, graduated timeline ruler scrubber, chapter bookmarks and local TXT reading list export. Illustrative demo data.",
        "tags": [
          "Year recap",
          "Halftone SVG",
          "Timeline scrubber"
        ]
      },
      "zh": {
        "name": "Almanac Twelve：年度文化回顾",
        "desc": "复古米白新闻纸与酒红配色年度文化回顾页，内置六张半调网点矢量海报横带、刻度时间轴滑块、章节收藏及本地 TXT 阅读清单导出。演示数据仅供静态展示。",
        "tags": [
          "年度回顾",
          "半调矢量",
          "时间轴滑块"
        ]
      }
    }
  },
  t356: {
    "slug": "alder-fieldnotes",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Alder Fieldnotes: Acoustic Bento",
        "desc": "Hồ sơ kiến trúc âm học dạng bento tông xanh phiến đá đêm và đồng hổ phách với máy hiện sóng 16 dải SVG động, bản đồ địa hình vịnh Bergen, quy trình 4 bước và tải tóm tắt brief TXT cục bộ. Không kèm máy chủ thu âm hay backend.",
        "tags": [
          "Hồ sơ bento",
          "Máy hiện sóng SVG",
          "Xuất brief TXT"
        ]
      },
      "en": {
        "name": "Alder Fieldnotes: Acoustic Bento",
        "desc": "A nocturnal slate indigo and brass amber acoustic architect bento profile featuring an animated 16-band SVG oscilloscope, Bergen fjord contour map, four-step method tabs and local TXT brief export. Static showcase; no audio backend.",
        "tags": [
          "Bento profile",
          "Oscilloscope SVG",
          "TXT brief"
        ]
      },
      "zh": {
        "name": "Alder Fieldnotes：声学便当档案",
        "desc": "深岩蓝与暖黄铜配色声学建筑师便当盒个人页，内置 16 频段动态矢量示波器、卑尔根等高线地图、四步流程切换及本地 TXT 简报导出。纯静态模板，不含音频后端。",
        "tags": [
          "便当档案",
          "示波器矢量",
          "本地简报"
        ]
      }
    },
    "access": "free"
  },
  t357: {
    "slug": "sable-casedeck",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Sable CaseDeck: Folio Stack",
        "desc": "Hồ sơ thiết kế công nghiệp và bao bì tông ô-liu khói tối và đỏ son đất nung với chồng 5 tấm dự án đẳng trục SVG tương tác, bộ lọc chuyên ngành, bảng danh mục triển lãm và tải hồ sơ JSON cục bộ. Dữ liệu demo tĩnh.",
        "tags": [
          "Thiết kế công nghiệp",
          "Chồng thẻ SVG",
          "Xuất JSON"
        ]
      },
      "en": {
        "name": "Sable CaseDeck: Folio Stack",
        "desc": "A smoked olive charcoal and terracotta industrial design archive featuring a five-layer animated orthographic SVG case stack, discipline catalogue filter, workshop sequence and local JSON dossier export. Fictional demo plates; no CMS backend.",
        "tags": [
          "Industrial folio",
          "Ortho stack SVG",
          "JSON dossier"
        ]
      },
      "zh": {
        "name": "Sable CaseDeck：工业叠卡作品集",
        "desc": "烟熏橄榄炭黑与赤陶红配色工业及包装设计作品集，内置五层正交矢量叠卡动画、学科筛选器、展览目录表及本地 JSON 档案导出。仅作静态演示。",
        "tags": [
          "工业作品集",
          "叠卡矢量",
          "JSON 导出"
        ]
      }
    }
  },
  t358: {
    "slug": "vellum-storyboard",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Vellum Storyboard: Motion Lab",
        "desc": "Trang giới thiệu bộ preset chuyển động biên tập tông sứ sáng và xanh coban với lưới 9 thẻ nghiêng SVG động, đồ thị đường cong cubic-bezier trực tiếp, chọn thời lượng và trình xuất danh sách cảnh JSON cục bộ. Không kèm hệ thống thanh toán.",
        "tags": [
          "Preset chuyển động",
          "Đồ thị Bezier SVG",
          "Shot-list JSON"
        ]
      },
      "en": {
        "name": "Vellum Storyboard: Motion Lab",
        "desc": "A daylight porcelain and ultramarine editorial motion kit page featuring a tilted nine-tile SVG storyboard matrix, live cubic-bezier curve plot, duration controls and local JSON shot-list builder. Static storefront; no checkout backend.",
        "tags": [
          "Motion presets",
          "Bezier curve SVG",
          "Shot-list JSON"
        ]
      },
      "zh": {
        "name": "Vellum Storyboard：动效分镜实验室",
        "desc": "日间瓷白与群青钴蓝配色编排动效预设展示页，内置九格倾斜矢量分镜矩阵、实时贝塞尔曲线图、时长切换与本地 JSON 分镜清单导出。纯静态模板，不含结账后台。",
        "tags": [
          "动效预设",
          "贝塞尔曲线",
          "分镜清单"
        ]
      }
    }
  },
  t353: {
    "slug": "cipherloom-relay",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Cipherloom Relay: Protocol Board",
        "desc": "Trang giao thức bảo mật tông rừng thông tối và xanh ngọc bạc hà với bảng mạch định tuyến 3 nút SVG có xung gói tin động, 4 chế độ mã hóa, bộ đo độ mạnh cụm mật khẩu và xuất protocol TXT cục bộ. Mẫu tĩnh, không kèm mạng truyền tin thật.",
        "tags": ["Giao thức bảo mật", "Sơ đồ SVG", "Đo entropy cục bộ"]
      },
      "en": {
        "name": "Cipherloom Relay: Protocol Board",
        "desc": "A botanical pine and mint emerald privacy protocol page featuring an animated 3-node SVG relay switchboard, four encryption modes, a local passphrase entropy calculator and TXT brief export. Static showcase; no live network backend.",
        "tags": ["Privacy protocol", "Relay SVG", "Entropy lab"]
      },
      "zh": {
        "name": "Cipherloom Relay：隐私协议路由台",
        "desc": "深松绿与薄荷青配色隐私协议展示页，内含动态三节点加密路由矢量图、四种协议模式切换、本地口令熵值测算及 TXT 简报导出。纯前端静态模板，不含真实加密后台。",
        "tags": ["隐私协议", "矢量路由", "本地熵值测算"]
      }
    },
    "access": "free"
  },
  t354: {
    "slug": "trackline-dossier",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Trackline Dossier: 400m Splits",
        "desc": "Hồ sơ vận động viên điền kinh tông bê tông sân vận động sáng và xanh coban với đường chạy 400m & đồng hồ bấm giờ SVG quay theo 4 cự ly, bảng thành tích giải đấu và tải hồ sơ báo chí JSON cục bộ. Dữ liệu minh họa tĩnh.",
        "tags": ["Hồ sơ thể thao", "Đường chạy SVG", "Xuất JSON"]
      },
      "en": {
        "name": "Trackline Dossier: 400m Splits",
        "desc": "A stadium concrete and cobalt blue track athlete portfolio with an animated 400m oval and chronometer SVG across four race distances, season competition table and local press-card JSON download. Fictional demo data; no live timing feed.",
        "tags": ["Athlete dossier", "400m oval SVG", "Press JSON"]
      },
      "zh": {
        "name": "Trackline Dossier：400 米田径分段档案",
        "desc": "体育场浅灰与钴蓝配色田径运动员个人档案，内置四项距离动态 400 米跑道与计时表矢量图、赛季成绩表及本地媒体资料 JSON 导出。演示数据仅供模板展示。",
        "tags": ["运动员档案", "跑道矢量图", "媒体卡片导出"]
      }
    }
  },
  t355: {
    "slug": "quartz-treasury",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Quartz Treasury: Maturity Ledger",
        "desc": "Trang quản trị nguồn vốn tông giấy ngà và tím mận hoàng gia với biểu đồ thang kỳ hạn 4 bậc & lăng kính SVG động, bảng phân bổ 4 kỳ hạn cập nhật tức thời theo quy mô vốn và xuất memo JSON cục bộ. Số liệu minh họa tĩnh, không phải tư vấn đầu tư.",
        "tags": ["Tài chính sổ cái", "Thang kỳ hạn SVG", "Xuất JSON"]
      },
      "en": {
        "name": "Quartz Treasury: Maturity Ledger",
        "desc": "An ivory ledger and sovereign plum treasury model featuring an animated 4-bucket SVG maturity ladder and faceted prism, live recalculating allocation table and local JSON memo export. Illustrative demo math only; not financial advice.",
        "tags": ["Treasury ledger", "Maturity SVG", "JSON memo"]
      },
      "zh": {
        "name": "Quartz Treasury：国债期限阶梯账本",
        "desc": "暖象牙纸与绛紫色机构现金管理展示页，内含动态四档期限柱图与棱镜矢量插画、随资金规模实时测算的配置表及本地 JSON 简报导出。仅作静态演示，不构成投资建议。",
        "tags": ["金融账本", "期限阶梯矢量", "JSON 导出"]
      }
    }
  },
  t350: {
    "slug": "loomfield-tapestry",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Loomfield Studio: Woven Tapestry",
        "desc": "Hồ sơ xưởng dệt kiến trúc tông chàm mực sâu và vàng nghệ với khung dệt Jacquard SVG tự vẽ có vật lý lò xo giảm chấn, 4 họa tiết dệt, bảng thông số sợi và tải file TXT cục bộ. Không backend hay giỏ hàng đi kèm.",
        "tags": ["Dệt kiến trúc", "Khung dệt SVG", "Xuất TXT"]
      },
      "en": {
        "name": "Loomfield Studio: Woven Tapestry",
        "desc": "An indigo dye vault and saffron gold textile studio portfolio featuring an interactive inline SVG Jacquard tapestry with damped spring drape physics, four woven motifs, fiber specs and local TXT export. No backend or checkout bundled.",
        "tags": ["Textile portfolio", "Loom SVG", "TXT export"]
      },
      "zh": {
        "name": "Loomfield Studio：建筑织毯工坊",
        "desc": "深靛青与藏红花金色织物工作室作品集，内置阻尼弹簧悬垂物理交互矢量织毯、4 种织纹切换、纤维规格表及本地 TXT 导出。纯前端静态模板，不含后台服务。",
        "tags": ["织物作品集", "矢量织机", "TXT 导出"]
      }
    },
    "access": "free"
  },
  t351: {
    "slug": "cinevault-reels",
    "cat": "entertainment",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Cinevault Archive: 35mm Reels",
        "desc": "Trang lưu trữ phim ngắn tông phòng tối espresso và đỏ máy chiếu với máy chiếu 35mm 2 trục quay quán tính SVG, bộ đổi tỷ lệ khung hình 1.37/1.85/2.39, lịch chiếu rạp và xuất cue JSON cục bộ. Minh họa tĩnh, không kèm phát video trực tuyến.",
        "tags": ["Điện ảnh 35mm", "Máy chiếu SVG", "Xuất JSON"]
      },
      "en": {
        "name": "Cinevault Archive: 35mm Reels",
        "desc": "A darkroom espresso and projector vermilion short-film archive with an animated twin-spool 35mm SVG projector, live 1.37/1.85/2.39 aperture matte switcher, theatrical screening timetable and local cue-sheet JSON export. Static showcase; no streaming backend.",
        "tags": ["35mm cinema", "Projector SVG", "JSON export"]
      },
      "zh": {
        "name": "Cinevault Archive：35mm 胶片放映档案",
        "desc": "暗房浓缩褐与放映红短片展映页，内含双卷轴 35mm 惯性旋转矢量放映机、1.37/1.85/2.39 画幅遮幅切换、展映排片表及本地 JSON 场记导出。纯前端展示，不含流媒体后台。",
        "tags": ["35mm 电影", "矢量放映机", "JSON 导出"]
      }
    }
  },
  t352: {
    "slug": "veranda-levels",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Veranda Levels: Timber Elevation",
        "desc": "Trang bất động sản kiến trúc tông đá vôi sáng và xanh tuyết tùng với mặt cắt 6 tầng gỗ–đá vôi SVG động, mô phỏng 3 góc nắng, chuyển đổi đơn vị m²/sq ft và tải hồ sơ tầng TXT cục bộ. Dữ liệu minh họa, không kết nối CRM thật.",
        "tags": ["Kiến trúc gỗ", "Chọn tầng SVG", "Mô phỏng nắng"]
      },
      "en": {
        "name": "Veranda Levels: Timber Elevation",
        "desc": "A warm architectural limestone ivory and cedar residential showcase with an interactive 6-level SVG timber courtyard cross-section, morning-to-afternoon sun path simulator, metric/imperial unit toggle and local TXT floor brief download. Illustrative demo; no live CRM.",
        "tags": ["Real estate", "Elevation SVG", "Sun simulator"]
      },
      "zh": {
        "name": "Veranda Levels：木构院落楼层选景",
        "desc": "暖石灰岩与雪松绿建筑住宅展示页，配备 6 层木构退台剖面交互矢量图、三时段日照轨迹切换、平方米/平方英尺换算及本地 TXT 户型简报导出。仅作前端演示，不含真实房源系统。",
        "tags": ["建筑住宅", "楼层剖面矢量", "日照模拟"]
      }
    }
  },
  t347: {
    "slug": "harborline-404",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Harborline 404: Maritime Signal",
        "desc": "Trang 404 tông xanh hải đồ đêm và đồng hổ phách với ngọn hải đăng SVG tự vẽ, la bàn chọn 4 góc phương vị và bộ khớp đường dẫn lỗi cục bộ. Không backend hay dịch vụ theo dõi đi kèm.",
        "tags": ["Trang 404", "Hải đăng SVG", "Dò route cục bộ"]
      },
      "en": {
        "name": "Harborline 404: Maritime Signal",
        "desc": "An observatory navy and warm amber 404 recovery page featuring an original brass lighthouse SVG beacon, four azimuth bearings and a local broken-path matcher. No backend or tracking bundled.",
        "tags": ["404 page", "Lighthouse SVG", "Local route matcher"]
      },
      "zh": {
        "name": "Harborline 404：海图信标引导页",
        "desc": "深海藏青与琥珀铜配色 404 引导页，内含原创灯塔方位罗盘矢量插画、四向方位切换与本地失效路径匹配。纯前端静态模板，不含后台服务。",
        "tags": ["404 页面", "灯塔矢量", "本地路径匹配"]
      }
    },
    "access": "free"
  },
  t348: {
    "slug": "kilnform-atelier",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Kilnform Atelier: Ceramic Bench",
        "desc": "Showroom gốm kiến trúc tông giấy cát ấm và đất nung với 4 dáng bình SVG tỷ lệ, 4 lớp men khoáng, 3 cấp kích thước và xuất bản thông số TXT/SVG cục bộ. Minh họa thiết kế, không kèm giỏ hàng hay đặt hàng.",
        "tags": ["Gốm kiến trúc", "Bàn men SVG", "Xuất TXT/SVG"]
      },
      "en": {
        "name": "Kilnform Atelier: Ceramic Bench",
        "desc": "A warm sandstone parchment and terracotta ceramics showcase with four proportional SVG vessel silhouettes, four stoneware glazes, three scales and local TXT/SVG spec export. Illustrative studio bench; no cart or checkout bundled.",
        "tags": ["Ceramics", "Glaze workbench", "TXT/SVG export"]
      },
      "zh": {
        "name": "Kilnform Atelier：建筑陶艺釉面台",
        "desc": "暖砂纸与窑变陶土色建筑陶艺展示页，内置 4 种比例矢量器型、4 款矿石釉色、3 档尺寸规格及本地 TXT/SVG 参数导出。仅作设计展示，不含商城下单后台。",
        "tags": ["建筑陶艺", "釉面配置台", "TXT/SVG 导出"]
      }
    }
  },
  t349: {
    "slug": "solgrid-dispatch",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
      "vi": {
        "name": "Solgrid Dispatch: Microgrid Model",
        "desc": "Bảng mô phỏng điện mặt trời và pin lưu trữ tông đá bazan ấm và đồng mặt trời với sơ đồ PV – inverter – tủ pin LFP 6 cell SVG động, bảng cân bằng 4 khung giờ và xuất JSON cục bộ. Tính toán minh họa, không kết nối công tơ thật.",
        "tags": ["Điện mặt trời", "Sơ đồ pin SVG", "Xuất JSON"]
      },
      "en": {
        "name": "Solgrid Dispatch: Microgrid Model",
        "desc": "A charcoal basalt and solar copper microgrid planner with an animated PV array, hybrid inverter and 6-cell LFP battery SVG schematic, live 4-window kWh dispatch table and local JSON export. Illustrative calculator; no live utility telemetry.",
        "tags": ["Microgrid", "Solar SVG", "JSON export"]
      },
      "zh": {
        "name": "Solgrid Dispatch：光伏储能调度台",
        "desc": "炭黑玄武岩与暖铜色微电网规划页，包含动态光伏阵列、逆变器与六节储能电池矢量示意图、四时段 kWh 平衡表及本地 JSON 导出。仅作前端演示测算，不接入真实电表。",
        "tags": ["微电网", "光伏示意图", "JSON 导出"]
      }
    }
  },
  t344: {
    "slug": "faq-cta",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Clear Desk: Help Index",
            "desc": "Chỉ mục tám câu hỏi có tìm kiếm theo từ, lọc chủ đề, liên kết đến câu trả lời và tải TXT các đáp án phù hợp. Hoạt động cục bộ; không AI hay dịch vụ hỗ trợ phía sau.",
            "tags": [
                "Trợ giúp",
                "Tìm kiếm cục bộ",
                "Xuất TXT"
            ]
        },
        "en": {
            "name": "Clear Desk: Help Index",
            "desc": "Eight real expandable answers with literal word search, topic filters, answer links and matching-answer TXT download. Runs locally without an AI or support service.",
            "tags": [
                "Help index",
                "Local search",
                "TXT export"
            ]
        },
        "zh": {
            "name": "Clear Desk: 帮助索引",
            "desc": "八个可展开的答案，支持字面词语搜索、主题筛选、答案链接与匹配答案TXT下载。在本地运行，不含AI或客服服务。",
            "tags": [
                "帮助索引",
                "本地搜索",
                "TXT导出"
            ]
        }
    },
    "access": "free"
},
  t345: {
    "slug": "wisa-space",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "WISA: Form & Space",
            "desc": "Cấu hình kệ ba khoang với chiều rộng, chiều cao và ba màu hoàn thiện. Tính kích thước tổng và tải sơ đồ SVG theo tỷ lệ. Minh họa thiết kế, không phải bản vẽ thi công hay hệ thống đặt hàng.",
            "tags": [
                "Nội thất",
                "Cấu hình kệ",
                "Xuất SVG"
            ]
        },
        "en": {
            "name": "WISA: Form & Space",
            "desc": "Compose a three-bay shelf with width, height and finish controls. Read computed dimensions and download a proportional SVG study. An illustration, not construction documentation or an ordering system.",
            "tags": [
                "Furniture",
                "Shelf configurator",
                "SVG export"
            ]
        },
        "zh": {
            "name": "WISA: 形与空间",
            "desc": "配置三格书架的宽度、高度和三种颜色，计算整体尺寸并下载比例SVG示意图。用于设计比较，不是施工图或订购系统。",
            "tags": [
                "家具",
                "书架配置",
                "SVG导出"
            ]
        }
    }
},
  t346: {
    "slug": "flowmate",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "FlowMate: Local Task Board",
            "desc": "Bảng việc ba trạng thái: thêm, sửa, chuyển và xóa có xác nhận, đếm thực tế, xuất/nhập JSON được kiểm tra. Dữ liệu trong phiên, cần lưu trước khi đóng; không tài khoản hay đồng bộ đám mây.",
            "tags": [
                "Bảng công việc",
                "JSON cục bộ",
                "Ba trạng thái"
            ]
        },
        "en": {
            "name": "FlowMate: Local Task Board",
            "desc": "A working three-stage task board: add, edit, move and confirm removal, read real counts, save or open validated JSON. Save before closing; no account or cloud sync.",
            "tags": [
                "Task board",
                "Local JSON",
                "Three stages"
            ]
        },
        "zh": {
            "name": "FlowMate: 本地任务板",
            "desc": "三阶段任务板：新增、编辑、移动、确认删除，显示实际计数并保存或打开经过验证的JSON。关闭前需保存，不含账户或云同步。",
            "tags": [
                "任务板",
                "本地JSON",
                "三个阶段"
            ]
        }
    }
},
  t343: {
    "slug": "logoisum-video-agency",
    "cat": "portfolio",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Frame Department: Composition Studio",
            "desc": "Studio motion với ba bố cục đồ họa SVG gốc. Thử khung ngang/vuông/dọc, đặt tên và tải contact sheet SVG tự chứa. Đồ họa được bố cục lại theo tỷ lệ; không dựng hoặc xuất video.",
            "tags": [
                "Studio motion",
                "Ba tỷ lệ",
                "Contact sheet SVG"
            ]
        },
        "en": {
            "name": "Frame Department: Composition Studio",
            "desc": "A fictional motion studio with three original graphic studies that recompose for landscape, square or portrait. Name the study and download a self-contained SVG contact sheet. No video renderer.",
            "tags": [
                "Motion studio",
                "Three frame shapes",
                "SVG contact sheet"
            ]
        },
        "zh": {
            "name": "Frame Department: 构图工作室",
            "desc": "虚构动态设计工作室，含三个原创图形方案，可按横向、正方形及纵向重新构图。支持命名并下载独立SVG联络表，不含视频渲染。",
            "tags": [
                "动态设计",
                "三种画幅",
                "SVG联络表"
            ]
        }
    }
},
  t342: {
    "slug": "hr-saas-hero",
    "cat": "communication",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Overlap: Team Hours",
            "desc": "So sánh ba khoảng giờ cùng ngày và múi giờ, tính phần giao theo phút, kiểm tra cuộc họp có vừa và tải kế hoạch TXT. Có timeline 24 giờ, trạng thái không trùng và chặn dữ liệu sai; không kết nối lịch.",
            "tags": [
                "Giờ chung của nhóm",
                "Phút chính xác",
                "Xuất TXT"
            ]
        },
        "en": {
            "name": "Overlap: Team Hours",
            "desc": "A working three-person same-day, same-timezone availability planner with integer-minute overlap, meeting-fit checks, a 24-hour timeline and TXT plan download. Honest empty/invalid states; no calendar connection.",
            "tags": [
                "Team overlap",
                "Integer minutes",
                "TXT export"
            ]
        },
        "zh": {
            "name": "Overlap: 团队共同时间",
            "desc": "三人同日同一时区的可用时间规划工具，按整数分钟计算交集、检查会议时长，提供24小时时间线及TXT下载。含无交集和错误状态，不连接日历。",
            "tags": [
                "共同时间",
                "整数分钟",
                "TXT导出"
            ]
        }
    }
},
  t341: {
    "slug": "beauty-categories",
    "cat": "commerce",
    "access": "free",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Morrow: Beauty Categories",
            "desc": "Bộ sưu tập chăm sóc cơ thể minh họa với sáu bao bì SVG gốc, lọc Face/Tools/Body và danh sách quà tải TXT tại máy. Lựa chọn giữ nguyên khi đổi bộ lọc; không có đặt hàng hoặc thanh toán.",
            "tags": [
                "Bộ sưu tập",
                "Lọc danh mục",
                "Danh sách quà"
            ]
        },
        "en": {
            "name": "Morrow: Beauty Categories",
            "desc": "A fictional care collection with six original SVG packages, Face/Tools/Body filters and a working local TXT gift list. Selections persist across filters. No ordering or payments.",
            "tags": [
                "Care collection",
                "Category filters",
                "Gift list"
            ]
        },
        "zh": {
            "name": "Morrow: 护理分类系列",
            "desc": "虚构护理系列，含六款原创SVG包装、Face/Tools/Body分类筛选与本地TXT礼物清单。切换分类保留选择，不含订购或付款服务。",
            "tags": [
                "护理系列",
                "分类筛选",
                "礼物清单"
            ]
        }
    }
},
  t340: {
    "slug": "acreage-farming",
    "cat": "education",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Acreage: Bed Planner",
            "desc": "Công cụ bố trí luống chữ nhật theo sáu kích thước mét: đếm luống, diện tích, khoảng đi và lề; xuất sơ đồ SVG đúng tỷ lệ. Tính hình học tại máy, không dự báo cây trồng hay năng suất.",
            "tags": [
                "Bố trí luống",
                "Sơ đồ tỷ lệ",
                "Xuất SVG"
            ]
        },
        "en": {
            "name": "Acreage: Bed Planner",
            "desc": "A working six-dimension rectangular bed layout tool. Counts beds, measures bed/outside area, preserves paths and margins, and exports a scaled SVG. Local geometry only; no crop or yield prediction.",
            "tags": [
                "Bed layout",
                "Scaled diagram",
                "SVG export"
            ]
        },
        "zh": {
            "name": "Acreage: 菜床布局工具",
            "desc": "可使用的矩形菜床规划工具，输入六项米制尺寸，计算数量与内外面积，保留通道和边距，并导出按比例 SVG。仅本地几何计算，不预测作物或产量。",
            "tags": [
                "菜床布局",
                "比例图",
                "SVG导出"
            ]
        }
    }
},
  t339: {
    "slug": "clearinvoice-saas-hero",
    "cat": "commerce",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "ClearInvoice: Quote Studio",
            "desc": "Soạn bản nháp báo giá cục bộ với ba dòng, số học cent chính xác, hai vùng tổng trực tiếp và tải văn bản. USD/EUR/GBP chỉ đổi nhãn; không có thuế, chuyển đổi tiền hay thanh toán.",
            "tags": [
                "Báo giá",
                "Số học cent",
                "Xuất văn bản"
            ]
        },
        "en": {
            "name": "ClearInvoice: Quote Studio",
            "desc": "A local three-line quote draft editor with exact cent arithmetic, live receipt and editor totals, reset and text download. USD/EUR/GBP labels only; no tax, conversion or payments.",
            "tags": [
                "Quote draft",
                "Exact cents",
                "Text export"
            ]
        },
        "zh": {
            "name": "ClearInvoice: 报价工作室",
            "desc": "本地三行报价草稿编辑器，使用整数分精确计算，含实时收据、编辑区总额、重置及文本下载。USD/EUR/GBP 仅更换标签，不含税务、汇率或付款服务。",
            "tags": [
                "报价草稿",
                "精确计算",
                "文本导出"
            ]
        }
    }
},
  t338: {
    "slug": "pixel-grid-hover",
    "cat": "portfolio",
    "access": "free",
    "video": true,
    "version": "1.0.0",
    "copy": {
        "vi": {
            "name": "Square Practice: Pixel Grid Hover",
            "desc": "Portfolio studio nhận diện với ba bộ SVG gốc, chuyển cảnh pixel, chọn dự án và ghi chú mở rộng. Mã thuần chạy offline; các dự án là concept hư cấu.",
            "tags": [
                "Portfolio",
                "Pixel motion",
                "SVG gốc"
            ]
        },
        "en": {
            "name": "Square Practice: Pixel Grid Hover",
            "desc": "An identity studio portfolio with three original SVG concept studies, a cancellable pixel-wipe viewer, project choices and expandable case notes. Works offline; all projects are fictional concepts.",
            "tags": [
                "Portfolio",
                "Pixel motion",
                "Original SVG"
            ]
        },
        "zh": {
            "name": "Square Practice: 像素作品集",
            "desc": "品牌设计工作室作品集，含三个原创 SVG 概念项目、可中断像素切换、项目选择与可展开说明。支持离线使用；全部项目均为虚构概念。",
            "tags": [
                "作品集",
                "像素动效",
                "原创SVG"
            ]
        }
    }
},
  t337: {
    slug: 'codercrest', cat: 'education', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'CoderCrest: Local JSON workbench', desc: 'Công cụ JSON cục bộ: kiểm tra cú pháp, định dạng 2/4 dấu cách, minify, đếm byte UTF-8 và tải .json. Giữ nguyên số lớn, thứ tự và khóa trùng, chuỗi escape; có bốn ví dụ tương tác. Không có API hoặc tài khoản.', tags: ['Công cụ JSON', 'Xử lý cục bộ', 'Giữ nguyên giá trị'] },
      en: { name: 'CoderCrest: Local JSON workbench', desc: 'A working local JSON syntax checker, 2/4-space formatter, minifier, UTF-8 byte counter and download tool. Preserves number literals, key order, duplicate keys and escapes; includes four loadable cases. No API or account.', tags: ['JSON workbench', 'Local processing', 'Value preservation'] },
      zh: { name: 'CoderCrest: 本地 JSON 工作台', desc: '可实际使用的本地 JSON 语法检查、2/4 空格格式化、压缩、UTF-8 字节统计与下载工具。保留数值原文、键顺序、重复键及转义，含四个可加载示例；不含 API 或账户。', tags: ['JSON 工作台', '本地处理', '保留原始值'] }
    }
  },
  t336: {
    slug: 'urban-jungle', cat: 'commerce', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'Urban Jungle: Room studies', desc: 'Studio cây minh họa với công cụ bố trí ba chậu trong sơ đồ phòng. Kéo, dùng bàn phím hoặc nút hướng, xem vị trí phần trăm, kiểm tra tâm chậu chồng sofa và tải SVG cục bộ. Sơ đồ không có tỷ lệ đo thực.', tags: ['Studio cây', 'Bố trí phòng', 'Xuất SVG'] },
      en: { name: 'Urban Jungle: Room studies', desc: 'An illustrated plant studio with a three-planter room tool. Drag, use arrow keys or direction buttons, inspect percentage positions and sofa-centre overlap, then download a local SVG. An illustrative diagram, not a scaled plan.', tags: ['Plant studio', 'Room planner', 'SVG export'] },
      zh: { name: 'Urban Jungle: 房间布局研究', desc: '植物工作室插画模板，含三个花盆的房间布局工具。支持拖动、键盘或方向按钮，显示百分比位置与沙发中心重叠提示，并在本地下载 SVG；示意图不代表真实尺寸。', tags: ['植物工作室', '房间布局', 'SVG 导出'] }
    }
  },
  t335: {
    slug: 'audio-showcase', cat: 'entertainment', access: 'free', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'Tonefield: Audio Showcase', desc: 'Nhãn âm thanh giả định với ba đoạn synth gốc bốn giây. Bộ nghe thực có chọn bài, phát/dừng, tua, âm lượng và tải WAV; waveform đo từ audio cục bộ. Không có giỏ hàng hoặc đăng ký.', tags: ['Âm thanh gốc', 'Bộ nghe offline', 'WAV'] },
      en: { name: 'Tonefield: Audio Showcase', desc: 'A fictional sound label with three original four-second synth studies. Play, pause, seek, adjust volume and download local WAVs; waveform artwork is measured from the actual audio. No checkout or subscription.', tags: ['Original audio', 'Offline player', 'WAV files'] },
      zh: { name: 'Tonefield: 声音展示', desc: '虚构唱片品牌模板，含三段原创四秒合成声音。可切换、播放、暂停、拖动进度、调音量及下载本地 WAV；波形取自真实音频。不含购物或订阅服务。', tags: ['原创音频', '离线播放器', 'WAV 文件'] }
    }
  },
  t334: {
    slug: 'art-landing', cat: 'commerce', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'Open Form: Art Landing', desc: 'Studio tranh đồ họa với ba tác phẩm tự tạo. Chọn khổ A3/A2/vuông, độ rộng mat và màu khung để xem kích thước ngoài tính theo mm, rồi tải kế hoạch hoặc mở email nháp; không nhận đơn hay thanh toán.', tags: ['Studio tranh', 'Tính kích thước khung', 'Kế hoạch treo tranh'] },
      en: { name: 'Open Form: Art Landing', desc: 'A graphic print studio with three original studies. Choose A3/A2/Square paper, mat width and frame finish, calculate the outer footprint and download a framing plan or open an email draft. No orders or checkout.', tags: ['Print studio', 'Frame configurator', 'Framing plan'] },
      zh: { name: 'Open Form: Art Landing', desc: '平面版画工作室模板，含三件原创作品。可选择 A3/A2/方形纸张、卡纸宽度与框色，计算外部尺寸并下载装框方案或打开邮件草稿；不含下单与支付。', tags: ['版画工作室', '画框配置', '装框方案'] }
    }
  },
  t333: {
    slug: 'dreamcore-landing', cat: 'entertainment', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'Dreamcore: Rooms without an address', desc: 'Triển lãm tưởng tượng gồm ba căn phòng SVG tự tạo, chuyển cảnh hai chiều và ba bảng màu. Khách viết lời nhắn rồi tải postcard SVG ngay trên máy; không có vé hoặc dịch vụ gửi dữ liệu.', tags: ['Nghệ thuật tương tác', 'Chuyển phòng', 'Postcard SVG'] },
      en: { name: 'Dreamcore: Rooms without an address', desc: 'An imaginary exhibition of three original SVG rooms with bidirectional scene transitions and three palettes. Add a message and download a self-contained postcard locally. No tickets or delivery service.', tags: ['Interactive art', 'Room transitions', 'SVG postcard'] },
      zh: { name: 'Dreamcore: 无地址的房间', desc: '由三个原创 SVG 房间组成的虚拟展览，支持双向场景切换及三种配色。填写留言后可在本地下载独立明信片文件；不含售票或发送服务。', tags: ['互动艺术', '场景切换', 'SVG 明信片'] }
    }
  },
  t332: {
    slug: 'vision-reveal', cat: 'portfolio', access: 'free', video: true, version: '1.0.0',
    copy: {
      vi: { name: 'Vision Reveal', desc: 'Studio đồ họa với ba nghiên cứu tự tạo, thanh kéo so sánh bản dựng và poster hoàn chỉnh. Bộ soạn brief tạo văn bản, tệp tải xuống và email nháp ngay trên máy; không gửi dữ liệu.', tags: ['Studio đồ họa', 'So sánh tác phẩm', 'Soạn brief'] },
      en: { name: 'Vision Reveal', desc: 'A graphic studio with three original studies and a draggable construction-to-poster comparison. Compose local project briefs, download text and open an email draft; no data is sent.', tags: ['Graphic studio', 'Artwork comparison', 'Brief composer'] },
      zh: { name: 'Vision Reveal', desc: '平面设计工作室模板，含三个原创研究及可拖动的草图与成品对比。可在本地编写项目简报、下载文本并打开邮件草稿；不发送数据。', tags: ['平面设计', '作品对比', '简报编辑'] }
    }
  },
  t331: {
    slug: 'equilibrium',
    cat: 'commerce',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'Equilibrium — Liquid Glass Wellness',
        desc: "Trang wellness với nền video kính lỏng, bộ đếm nhịp thở 60 giây và lịch hoạt động tính tổng phút; form chỉ minh họa cục bộ.",
        tags: ['Liquid Glass', 'Wellness App', 'Breathwork Canvas']
      },
      en: {
        name: 'Equilibrium — Liquid Glass Wellness',
        desc: "Liquid-glass video landing page with a sixty-second breathing timer and a daily activity planner that totals selected minutes. Forms are local demos.",
        tags: ['Liquid Glass', 'Wellness App', 'Breathwork Canvas']
      },
      zh: {
        name: 'Equilibrium — 液态玻璃身心健康主页',
        desc: "液态玻璃视频落地页，提供六十秒呼吸计时与每日活动分钟统计；表单仅为本地演示。",
        tags: ['液态玻璃', '身心健康', '呼吸冥想画布']
      }
    }
  },

  t330: {
    slug: 'blog-showcase',
    cat: 'portfolio',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'Behind the Lens — Photography Journal',
        desc: "Tạp chí nhiếp ảnh với bốn bài mẫu, video cục bộ, bộ lọc chủ đề và cửa sổ đọc bài; viewfinder minh họa hệ số crop 1,5× và góc nhìn, form chỉ kiểm tra cục bộ.",
        tags: ['Photography Blog', 'Video Cards', 'Optical Viewfinder']
      },
      en: {
        name: 'Behind the Lens — Photography Journal',
        desc: "A photography journal with four local-video essays, category filters and an accessible reader; an illustrative 1.5× crop viewfinder with angle readouts and a local-only form.",
        tags: ['Photography Blog', 'Video Cards', 'Optical Viewfinder']
      },
      zh: {
        name: 'Behind the Lens — 摄影师视觉日志',
        desc: "摄影日志含四篇本地视频示例文章、分类筛选与无障碍阅读弹窗，并提供1.5倍裁切取景示意、视角计算及本地表单演示。",
        tags: ['摄影博客', '视频卡片', '光学取景模拟']
      }
    }
  },

  t329: {
    slug: 'balloon-drop',
    cat: 'commerce',
    access: 'free',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'olla — Stack-Smart Kitchenware',
        desc: "Cảnh grill treo bằng bóng bay hạ xuống bếp theo cuộn, với 48 khung hình cục bộ, bộ tính không gian minh họa và hộp xem sản phẩm mẫu.",
        tags: ['Scroll Physics', 'Dual-Canvas Clip', 'Kitchenware D2C']
      },
      en: {
        name: 'olla — Stack-Smart Kitchenware',
        desc: "A balloon-lifted folding grill lands on a kitchen counter as you scroll, using 48 local frames, an illustrative space planner and a demo product-preview dialog.",
        tags: ['Scroll Physics', 'Dual-Canvas Clip', 'Kitchenware D2C']
      },
      zh: {
        name: 'olla — 叠放式智能厨具落地页',
        desc: "气球悬挂的折叠烤盘随滚动落到厨房台面，含48帧本地动画、示例空间规划器和产品预览弹窗。",
        tags: ['滚动重力物理', '双画布遮罩', '智能厨具电商']
      }
    }
  },

  t328: {
    slug: 'fashion-lookbook',
    cat: 'commerce',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'NOWHERE® — 3D Ring & Receipt Lookbook',
        desc: "Lookbook chín bộ đồ với vòng xoay 3D, chế độ lưới, chọn size và hóa đơn minh họa; giỏ hàng chỉ lưu trong phiên mở trang.",
        tags: ['3D Spring Ring', 'Thermal Receipt', 'Fashion Lookbook']
      },
      en: {
        name: 'NOWHERE® — 3D Ring & Receipt Lookbook',
        desc: "Nine-look clothing carousel with Ring/Grid views, garment sizing and itemised demo receipts; a local bag and three-piece price estimator.",
        tags: ['3D Spring Ring', 'Thermal Receipt', 'Fashion Lookbook']
      },
      zh: {
        name: 'NOWHERE® — 3D 环形秀场与热敏小票画册',
        desc: "九套穿搭的环形与网格展示，提供尺码选择、演示明细收据、本地购物袋和三件搭配价格计算器。",
        tags: ['3D 弹簧转环', '热敏小票交互', '时装画册']
      }
    }
  },

  t327: {
    slug: 'clothing-rail',
    cat: 'commerce',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'Offcut — 3D Streetwear Drop Rail',
        desc: "Showroom streetwear với giàn treo 3D gồm 10 mẫu, xem chi tiết hai chiều, bảng size minh họa và danh mục đọc được khi tắt JavaScript.",
        tags: ["Giàn treo 3D","10 thiết kế","Bảng size"]
      },
      en: {
        name: 'Offcut — 3D Streetwear Drop Rail',
        desc: "A ten-piece CSS 3D streetwear rail with directional detail views, an illustrative size chart and a readable collection ledger.",
        tags: ["3D Garment Rail","Ten-Piece Collection","Fit Chart"]
      },
      zh: {
        name: 'Offcut — 3D 街头服饰挂衣杆展厅',
        desc: "十件街头服装的CSS 3D展示衣架，支持双向细节浏览、示例尺码表及可直接阅读的产品目录。",
        tags: ["3D衣架","十件系列","尺码表"]
      }
    }
  },

  t326: {
    slug: 'storybook',
    cat: 'portfolio',
    access: 'free',
    version: "1.0.1",
    video: true,
    copy: {
      vi: {
        name: 'Little Lantern — 3D Interactive Storybook',
        desc: "Sách tranh 3D bốn chương, lật trang bằng cuộn, chuột và bàn phím; kèm bộ chỉnh ánh sáng đèn lồng và hộp thoại hỏi về ấn bản.",
        tags: ["Sách 3D","Lật trang","Đèn lồng"]
      },
      en: {
        name: 'Little Lantern — 3D Interactive Storybook',
        desc: "A four-spread 3D picture book with scroll, pointer and keyboard page turns, a lantern inspector and edition enquiry dialog.",
        tags: ["3D Storybook","Page Turns","Lantern Lab"]
      },
      zh: {
        name: 'Little Lantern — 3D 交互立体绘本',
        desc: "四个跨页的3D绘本，支持滚动、鼠标和键盘翻页，配有灯笼光色调节和版本咨询窗口。",
        tags: ["3D绘本","翻页互动","灯笼实验室"]
      }
    }
  },

  t325: {
    slug: 'curved-reel',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Norro. — Curved Cinema Showreel',
        desc: 'Showreel điện ảnh Bắc Âu sử dụng WebGL2 uốn cong dải phim 16:9 trên mặt trụ lõm, tiêu đề Anton cuộn dọc, màn mở Case Study trượt từ đỉnh trang, danh mục nghiêng vô tận và chuyển đổi Sáng/Tối đồng bộ shader.',
        tags: ['WebGL2 Shader', 'Film Studio', 'Curved Showreel']
      },
      en: {
        name: 'Norro. — Curved Cinema Showreel',
        desc: 'Nordic film studio showreel powered by a custom WebGL2 concave-cylinder fragment shader, rolling Anton display titles, top-down clip-path case studies, skewed infinite project index, and shader-synced theme toggle.',
        tags: ['WebGL2 Shader', 'Film Studio', 'Curved Showreel']
      },
      zh: {
        name: 'Norro. — 弧幕电影作品展映',
        desc: '北欧电影工作室展映模板，搭载自定义 WebGL2 凹面柱体着色器、滚动巨幅标题、下拉式案例画廊、无限倾斜索引与明暗着色器切换。',
        tags: ['WebGL2 着色器', '影视工作室', '弧幕展映']
      }
    }
  },

  t324: {
    slug: 'building-atlas',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Plinth — Shared Interiors',
        desc: 'Tập bản đồ biên tập kiến trúc gồm 35 công trình với dải băng thẻ sách 3D trôi theo cuộn trang, kệ sách đứng 3D lật bìa khi rê chuột, bộ lọc tìm kiếm trực tiếp và hiệu ứng sách bay xoay 360° mở trang đọc.',
        tags: ['Architecture Atlas', '3D Book Flight', 'Editorial']
      },
      en: {
        name: 'Plinth — Shared Interiors',
        desc: 'Dark editorial architectural atlas featuring a depth-of-field 3D paper book-card ribbon, interactive upright 3D bookshelf spines, rotating search placeholder, and full-turn 3D spinning book flight into reading view.',
        tags: ['Architecture Atlas', '3D Book Flight', 'Editorial']
      },
      zh: {
        name: 'Plinth — 建筑空间图鉴',
        desc: '暗调建筑编辑图鉴，配备景深 3D 纸质书卡飘带、悬停展开的立体书脊书架、实时搜索过滤与 360° 旋转飞入阅读视图动画。',
        tags: ['建筑图鉴', '3D 书籍动效', '编辑设计']
      }
    }
  },

  t323: {
    slug: 'pixel-garden',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Dune Play · Grovekit',
        desc: 'Sân chơi thực vật sa mạc fat-pixel tương tác trực tiếp: vật lý gió lò xo tắt dần, bão rụng lá tích tụ trên cát, chế độ X-Ray khung xương nhánh, âm thanh gió Web Audio và mọc tán lá trở lại.',
        tags: ['Interactive Canvas', 'Pixel Physics', 'Design Toy']
      },
      en: {
        name: 'Dune Play · Grovekit',
        desc: 'Interactive fat-pixel desert botanical playground with damped spring wind physics, storm foliage shedding onto sand mounds, X-Ray branch skeleton view, Web Audio wind synthesis, and canopy regrowth.',
        tags: ['Interactive Canvas', 'Pixel Physics', 'Design Toy']
      },
      zh: {
        name: 'Dune Play · 像素沙丘植物园',
        desc: '交互式像素沙漠植物游乐场，内置阻尼弹簧风力物理、风暴落叶沙堆、X 光枝干透视、Web Audio 风声合成与树冠再生动画。',
        tags: ['交互画布', '像素物理', '创意组件']
      }
    }
  },

  t322: {
    slug: 'venture-fund',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Hale Moor — Frontier Venture Fund',
        desc: 'Trang quỹ đầu tư công nghệ mũi nhọn dẫn dắt theo cuộn trang với cầu hạt 3D ánh sắc cầu vồng biến hình thành khối tinh thể đa diện, chuyển nền pastel mượt, danh mục 15 thương vụ và vòng xoay 12 đối tác.',
        tags: ['Venture Capital', '3D Particle Morph', 'Scroll Craft']
      },
      en: {
        name: 'Hale Moor — Frontier Venture Fund',
        desc: 'Scroll-driven frontier venture fund showcase morphing a 2,400-point iridescent particle sphere into a faceted crystal over cross-fading pastel stages, paired with a 4-column track record and partner wheel.',
        tags: ['Venture Capital', '3D Particle Morph', 'Scroll Craft']
      },
      zh: {
        name: 'Hale Moor — 前沿创投基金',
        desc: '滚动驱动的前沿风险投资网站，融合虹彩 3D 粒子球与多面体水晶变形、柔和渐变舞台、15 家被投组合筛选及合伙人转盘。',
        tags: ['风险投资', '3D 粒子变形', '滚动叙事']
      }
    }
  },

  t321: {
    slug: 'halftone-faq',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Solace — AI Co-Pilot & FAQ',
        desc: 'Giao diện AI Co-Pilot tông nâu hổ phách ấm với trường hạt halftone 2D chuyển động dạng sóng âm thanh, bảng phân loại ưu tiên Linear/Slack/Figma, hộp kính mờ FAQ mượt và chân trang đồng bộ.',
        tags: ['AI Co-Pilot', 'Halftone Canvas', 'Warm Glass UI']
      },
      en: {
        name: 'Solace — AI Co-Pilot & FAQ',
        desc: 'Warm obsidian-and-amber AI workspace co-pilot featuring a live ragged-top halftone audio-meter dot canvas, interactive priority triage queue, smooth CSS grid-row glass FAQ accordion, and warm glass footer.',
        tags: ['AI Co-Pilot', 'Halftone Canvas', 'Warm Glass UI']
      },
      zh: {
        name: 'Solace — AI 协作助手与问答',
        desc: '暖黑琥珀色调 AI 协作助手页面，搭载实时半调圆点频谱画布、多源优先级队列演示、毛玻璃平滑折叠问答与玻璃底栏。',
        tags: ['AI 助手', '半调画布', '毛玻璃界面']
      }
    }
  },

  t320: {
    slug: 'halo-prism',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Halo — The P3 Palette Kit',
        desc: 'Bộ công cụ bảng màu dải rộng Display-P3 với lăng kính thủy tinh tán sắc ánh sáng thời gian thực theo phương trình Cauchy, thanh sao chép lệnh Tokens/CSS/Figma/API và trình kiểm tra thang màu OKLCH.',
        tags: ['Display-P3', 'Prism Raytracing', 'Design System']
      },
      en: {
        name: 'Halo — The P3 Palette Kit',
        desc: 'Wide-gamut Display-P3 palette toolkit featuring real-time Cauchy optical dispersion through a beveled glass prism, interactive Tokens/CSS/Figma/API command switcher, and live perceptual OKLCH swatch inspector.',
        tags: ['Display-P3', 'Prism Raytracing', 'Design System']
      },
      zh: {
        name: 'Halo — Display-P3 广色域调色板',
        desc: '广色域色彩系统着陆页，内置实时柯西光学棱镜色散渲染、Tokens/CSS/Figma/API 命令切换栏与 OKLCH 感知色阶检视器。',
        tags: ['广色域 P3', '光学棱镜', '设计系统']
      }
    }
  },

  t319: {
    slug: 'mars-trips',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Mars Trips",
        desc: "Giao diện web Mars Trips với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Mars Trips",
        desc: "Bespoke Mars Trips web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Mars Trips",
        desc: "单文件自包含 Mars Trips 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t318: {
    slug: 'pirate-ship',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Pirate Ship",
        desc: "Giao diện web Pirate Ship với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Pirate Ship",
        desc: "Bespoke Pirate Ship web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Pirate Ship",
        desc: "单文件自包含 Pirate Ship 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t317: {
    slug: 'phoenix-ignis',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Phoenix ignis",
        desc: "Giao diện web Phoenix ignis với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Phoenix ignis",
        desc: "Bespoke Phoenix ignis web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Phoenix ignis",
        desc: "单文件自包含 Phoenix ignis 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t316: {
    slug: 'bookshop',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Bookshop",
        desc: "Giao diện web Bookshop với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Bookshop",
        desc: "Bespoke Bookshop web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Bookshop",
        desc: "单文件自包含 Bookshop 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t315: {
    slug: 'kindred-dot-hands-hero',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Kindred Dot Hands Hero",
        desc: "Giao diện web Kindred Dot Hands Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Community", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Kindred Dot Hands Hero",
        desc: "Bespoke Kindred Dot Hands Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Community", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Kindred Dot Hands Hero",
        desc: "单文件自包含 Kindred Dot Hands Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t314: {
    slug: 'halden-ai-teammate-hero',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Halden AI Teammate Hero",
        desc: "Giao diện web Halden AI Teammate Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Halden AI Teammate Hero",
        desc: "Bespoke Halden AI Teammate Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Halden AI Teammate Hero",
        desc: "单文件自包含 Halden AI Teammate Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t313: {
    slug: 'hollowmere-halloween-descent',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Hollowmere Halloween Descent",
        desc: "Giao diện web Hollowmere Halloween Descent với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Halloween", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Hollowmere Halloween Descent",
        desc: "Bespoke Hollowmere Halloween Descent web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Halloween", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Hollowmere Halloween Descent",
        desc: "单文件自包含 Hollowmere Halloween Descent 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t312: {
    slug: 'scanner-comparison',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Scanner Comparison",
        desc: "Giao diện web Scanner Comparison với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Scanner Comparison",
        desc: "Bespoke Scanner Comparison web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Scanner Comparison",
        desc: "单文件自包含 Scanner Comparison 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t311: {
    slug: 'sun-timeline',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Sun Timeline",
        desc: "Giao diện web Sun Timeline với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Sun Timeline",
        desc: "Bespoke Sun Timeline web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Sun Timeline",
        desc: "单文件自包含 Sun Timeline 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t310: {
    slug: 'tana-elephant',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Tana Elephant",
        desc: "Giao diện web Tana Elephant với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Tana Elephant",
        desc: "Bespoke Tana Elephant web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Tana Elephant",
        desc: "单文件自包含 Tana Elephant 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t309: {
    slug: 'wild-pil',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Wild Pil",
        desc: "Giao diện web Wild Pil với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Wild Pil",
        desc: "Bespoke Wild Pil web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Wild Pil",
        desc: "单文件自包含 Wild Pil 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t308: {
    slug: 'agent-hero',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Agent Hero",
        desc: "Giao diện web Agent Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Agent Hero",
        desc: "Bespoke Agent Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["AI", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Agent Hero",
        desc: "单文件自包含 Agent Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t307: {
    slug: 'oda-hero',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Oda Hero",
        desc: "Giao diện web Oda Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["History", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Oda Hero",
        desc: "Bespoke Oda Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["History", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Oda Hero",
        desc: "单文件自包含 Oda Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t306: {
    slug: 'offline',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Offline",
        desc: "Giao diện web Offline với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Footer", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Offline",
        desc: "Bespoke Offline web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Footer", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Offline",
        desc: "单文件自包含 Offline 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t305: {
    slug: 'orvante-agency',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Orvante Agency",
        desc: "Giao diện web Orvante Agency với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Orvante Agency",
        desc: "Bespoke Orvante Agency web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Orvante Agency",
        desc: "单文件自包含 Orvante Agency 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t304: {
    slug: 'facet-glass',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Facet Glass",
        desc: "Giao diện web Facet Glass với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Facet Glass",
        desc: "Bespoke Facet Glass web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Facet Glass",
        desc: "单文件自包含 Facet Glass 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t303: {
    slug: 'velia',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Velia",
        desc: "Giao diện web Velia với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Editorial", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Velia",
        desc: "Bespoke Velia web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Editorial", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Velia",
        desc: "单文件自包含 Velia 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t302: {
    slug: 'axon',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "AXON",
        desc: "Giao diện web AXON với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "AXON",
        desc: "Bespoke AXON web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "AXON",
        desc: "单文件自包含 AXON 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t301: {
    slug: 'verra-events-hero',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Verra Events Hero",
        desc: "Giao diện web Verra Events Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Community", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Verra Events Hero",
        desc: "Bespoke Verra Events Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Community", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Verra Events Hero",
        desc: "单文件自包含 Verra Events Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t300: {
    slug: 'glass-portfolio',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Glass Portfolio",
        desc: "Giao diện web Glass Portfolio với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Glass Portfolio",
        desc: "Bespoke Glass Portfolio web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Glass Portfolio",
        desc: "单文件自包含 Glass Portfolio 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t299: {
    slug: 'fox-couture',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Fox Couture",
        desc: "Giao diện web Fox Couture với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Fox Couture",
        desc: "Bespoke Fox Couture web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Fox Couture",
        desc: "单文件自包含 Fox Couture 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t298: {
    slug: 'album-flow',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Album Flow",
        desc: "Giao diện web Album Flow với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Music", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Album Flow",
        desc: "Bespoke Album Flow web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Music", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Album Flow",
        desc: "单文件自包含 Album Flow 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t297: {
    slug: 'spin-product',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Spin Product",
        desc: "Giao diện web Spin Product với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Spin Product",
        desc: "Bespoke Spin Product web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Spin Product",
        desc: "单文件自包含 Spin Product 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t296: {
    slug: 'trend-carousel',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Trend Carousel",
        desc: "Giao diện web Trend Carousel với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Trend Carousel",
        desc: "Bespoke Trend Carousel web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Trend Carousel",
        desc: "单文件自包含 Trend Carousel 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t295: {
    slug: 'work-ribbon',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Work Ribbon",
        desc: "Giao diện web Work Ribbon với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Work Ribbon",
        desc: "Bespoke Work Ribbon web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Work Ribbon",
        desc: "单文件自包含 Work Ribbon 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t294: {
    slug: 'card-stack',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Card Stack",
        desc: "Giao diện web Card Stack với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Card Stack",
        desc: "Bespoke Card Stack web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Card Stack",
        desc: "单文件自包含 Card Stack 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t293: {
    slug: 'future-fashion',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Future Fashion",
        desc: "Giao diện web Future Fashion với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Future Fashion",
        desc: "Bespoke Future Fashion web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Future Fashion",
        desc: "单文件自包含 Future Fashion 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t292: {
    slug: 'bag-slots',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Bag Slots",
        desc: "Giao diện web Bag Slots với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Bag Slots",
        desc: "Bespoke Bag Slots web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Bag Slots",
        desc: "单文件自包含 Bag Slots 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t291: {
    slug: 'outfit-drop',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Outfit Drop",
        desc: "Giao diện web Outfit Drop với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Ecommerce", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Outfit Drop",
        desc: "Bespoke Outfit Drop web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Ecommerce", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Outfit Drop",
        desc: "单文件自包含 Outfit Drop 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t290: {
    slug: 'main-character',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Main Character",
        desc: "Giao diện web Main Character với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Main Character",
        desc: "Bespoke Main Character web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Fashion", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Main Character",
        desc: "单文件自包含 Main Character 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t289: {
    slug: 'robot-jellyfish',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Robot Jellyfish",
        desc: "Giao diện web Robot Jellyfish với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Robot Jellyfish",
        desc: "Bespoke Robot Jellyfish web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["3D", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Robot Jellyfish",
        desc: "单文件自包含 Robot Jellyfish 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t288: {
    slug: 'moss-island',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Moss Island",
        desc: "Giao diện web Moss Island với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Moss Island",
        desc: "Bespoke Moss Island web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Moss Island",
        desc: "单文件自包含 Moss Island 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t287: {
    slug: 'crystal-koi',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Crystal Koi",
        desc: "Giao diện web Crystal Koi với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Crystal Koi",
        desc: "Bespoke Crystal Koi web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Crystal Koi",
        desc: "单文件自包含 Crystal Koi 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t286: {
    slug: 'virtual-fitting',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Virtual Fitting",
        desc: "Giao diện web Virtual Fitting với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Ecommerce", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Virtual Fitting",
        desc: "Bespoke Virtual Fitting web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Ecommerce", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Virtual Fitting",
        desc: "单文件自包含 Virtual Fitting 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t285: {
    slug: 'pink-rider',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Pink Rider",
        desc: "Giao diện web Pink Rider với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Pink Rider",
        desc: "Bespoke Pink Rider web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Pink Rider",
        desc: "单文件自包含 Pink Rider 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t284: {
    slug: 'design-collage',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Design Collage",
        desc: "Giao diện web Design Collage với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Interactive", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Design Collage",
        desc: "Bespoke Design Collage web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Interactive", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Design Collage",
        desc: "单文件自包含 Design Collage 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t283: {
    slug: 'particle-brain',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Nously — 3D Particle Brain AI",
        desc: "Nền tảng trí tuệ tập thể Nously AI: mô hình bộ não 3D cấu thành từ 2.600 tam giác wireframe đa sắc phản hồi theo trỏ chuột, hiệu ứng phân rã không gian 3D theo cuộn trang và trạm truy vấn tri thức doanh nghiệp trực tiếp.",
        tags: ["3D Particle Brain", "Scroll Explosion", "Collective Intelligence"]
      },
      en: {
        name: "Nously — 3D Particle Brain AI",
        desc: "Nously collective intelligence platform featuring an interactive 2,600-triangle 3D wireframe brain with magnetic cursor magnification, scroll-driven 3D fragment dispersion, and a live enterprise knowledge query simulator.",
        tags: ["3D Particle Brain", "Scroll Explosion", "Collective Intelligence"]
      },
      zh: {
        name: "Nously — 3D 粒子脑集体智慧平台",
        desc: "Nously 企业集体智慧 AI 平台：由 2,600 个多彩线框三角形构成的交互式 3D 大脑模型，支持鼠标磁力放大、滚动驱动 3D 碎片扩散与实时知识图谱查询模拟器。",
        tags: ["3D 粒子大脑", "滚动空间扩散", "企业知识引擎"]
      }
    }
  },

  t282: {
    slug: 'vasari-curved-archive',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Leon Vasari Curved VHS Archive",
        desc: "Lưu trữ điện ảnh băng từ VHS uốn vòng cung 3D của Leon Vasari (1955–1990): kệ băng lùi sâu theo đường cong không gian, chữ Kanji halftone khổng lồ 映画の記憶, thước dòng thời gian 1955–1990 và trang chi tiết phim loang mực SVG.",
        tags: ["Curved 3D VHS Arc", "Halftone Kanji", "Interactive Timeline"]
      },
      en: {
        name: "Leon Vasari Curved VHS Archive",
        desc: "Curved 3D VHS film archive hero for director Leon Vasari featuring depth-receding arc geometry, giant halftone kanji (映画の記憶), an interactive 1955–1990 timeline ruler, and an ink-bleed SVG poster detail sheet.",
        tags: ["Curved 3D VHS Arc", "Halftone Kanji", "Interactive Timeline"]
      },
      zh: {
        name: "Leon Vasari 弧形 3D VHS 电影档案馆",
        desc: "导演 Leon Vasari 弧形景深 3D VHS 录影带档案馆：向两侧弯曲退缩的立体书架、巨型半调网点汉字（映画の記憶）、1955–1990 交互时间轴与 SVG 水墨晕染详情页。",
        tags: ["弧形 3D 录影带架", "半调网点汉字", "交互式时间轴"]
      }
    }
  },

  t281: {
    slug: 'leon-vasari',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Leon Vasari VHS Filmography",
        desc: "Kệ băng từ VHS 3D của đạo diễn Leon Vasari (1958–1989): 36 hộp băng VHS xếp liền kề trên nền giấy in hạt, tự động xoay mở mặt bìa 3D khi chọn, đi kèm trang chi tiết phim loang mực SVG feDisplacementMap.",
        tags: ["3D VHS Shelf", "SVG Ink Blot Reveal", "Director Filmography"]
      },
      en: {
        name: "Leon Vasari VHS Filmography",
        desc: "Endless 3D VHS filmography shelf for director Leon Vasari (1958–1989) featuring physical 3D cuboid tape rotation, masked bilingual captions, a cobalt OPEN cursor, and an ink-bleed SVG poster detail sheet.",
        tags: ["3D VHS Shelf", "SVG Ink Blot Reveal", "Director Filmography"]
      },
      zh: {
        name: "Leon Vasari VHS 录影带作品架",
        desc: "电影导演 Leon Vasari (1958–1989) 3D VHS 录影带无限书架：纸质颗粒背景、3D 盒体翻转展开、双语遮罩字幕、钴蓝动态光标与 SVG 水墨晕染海报详情页。",
        tags: ["3D 录影带书架", "水墨晕染遮罩", "导演作品集"]
      }
    }
  },

  t280: {
    slug: 'try-the-look',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Try the Look — Nike 3D Runway",
        desc: "Trải nghiệm sàn diễn thời trang 3D Nike Streetwear: vòng xoay 6 bộ trang phục toàn thân với vật lý lò xo 95Hz, lightbox phóng to FLIP đính ghim sản phẩm, bảng chọn size trực tiếp và giỏ đồ Styling Bag lưu trữ cục bộ.",
        tags: ["3D Ring Carousel", "FLIP Lightbox Pins", "Interactive Styling Bag"]
      },
      en: {
        name: "Try the Look — Nike 3D Runway",
        desc: "Nike-branded 3D streetwear outfit runway featuring a 6-look depth ring carousel, custom Drag/View cursor, FLIP zoom lightbox with numbered pins, inline size pickers, and a local styling bag.",
        tags: ["3D Ring Carousel", "FLIP Lightbox Pins", "Interactive Styling Bag"]
      },
      zh: {
        name: "Try the Look — Nike 3D 秀场穿搭",
        desc: "Nike 街头潮流 3D 环形秀场展示：六套全身造型景深转盘、Drag/View 动态光标、FLIP 缩放热点弹窗、内联尺码选择器与本地穿搭购物袋。",
        tags: ["3D 环形转盘", "FLIP 缩放热点", "交互式穿搭袋"]
      }
    }
  },

  t279: {
    slug: 'maison-vell',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Maison Vell Runway Depth",
        desc: "Lookbook sàn diễn thời trang cao cấp Maison Vell: 6 người mẫu xếp hàng theo chiều sâu không gian với 7 điểm dừng nội suy độ mờ/tỷ lệ, cột 12 sản phẩm cuộn đồng bộ vô tận và con trỏ vòng nhẫn biến thiên.",
        tags: ["Runway Depth Lookbook", "SVG Sprite Cropping", "Synchronized Product Rail"]
      },
      en: {
        name: "Maison Vell Runway Depth",
        desc: "Full-viewport luxury fashion lookbook where six models recede into blurred depth along a 7-stop interpolation line, paired with a synchronized 12-piece looping product rail and rolling look counter.",
        tags: ["Runway Depth Lookbook", "SVG Sprite Cropping", "Synchronized Product Rail"]
      },
      zh: {
        name: "Maison Vell 秀场景深造型录",
        desc: "Maison Vell 全屏高级时装秀场造型录：六位模特按七级景深插值队列延伸，搭配右侧 12 件单品无限循环同步滚动栏与动态翻转造型编号。",
        tags: ["秀场景深队列", "SVG 精灵裁切", "同步商品滚轴"]
      }
    }
  },

  t278: {
    slug: 'saas-value',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Questly AI Search Citation",
        desc: "Nền tảng tối ưu hóa trích dẫn AI Search & ChatGPT: bầu trời đồng cỏ thực tế với lớp cỏ tiền cảnh đè lên bảng điều khiển CareNest tối màu, kết hợp bộ tính toán hiển thị trích dẫn AI tương tác trực tiếp.",
        tags: ["AI Search SEO", "CareNest Dashboard", "Foreground Grass Depth"]
      },
      en: {
        name: "Questly AI Search Citation",
        desc: "AI search citation & ChatGPT visibility hero featuring a scenic meadow backdrop, dark CareNest dashboard frame overlapped by a foreground grass layer, and an interactive citation calculator.",
        tags: ["AI Search SEO", "CareNest Dashboard", "Foreground Grass Depth"]
      },
      zh: {
        name: "Questly AI 搜索引用平台",
        desc: "Questly AI 搜索与 ChatGPT 引用优化平台：自然草地天空背景、前景草丛图层覆盖 CareNest 暗色仪表盘，内置交互式 AI 引用率计算器。",
        tags: ["AI 搜索优化", "暗色仪表盘", "前景景深"]
      }
    }
  },

  t277: {
    slug: 'fun-404-page',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "TinyTrails 404 Adventure",
        desc: "Trang 404 toàn màn hình rực rỡ trên nền cam #F16524: chữ 404 khổng lồ phía sau khung video nhân vật 3D cầm kính lúp, thanh điều hướng viên nang trắng, ngăn kéo menu trượt và bộ lọc đường mòn khám phá cho trẻ em.",
        tags: ["404 Experience", "3D Video Stage", "Kids Trail Finder"]
      },
      en: {
        name: "TinyTrails 404 Adventure",
        desc: "Vibrant fullscreen #F16524 orange 404 experience with oversized background numerals, a centered 3D magnifying-glass character video, pill navbar with slide-in drawer, and an interactive kids trail finder.",
        tags: ["404 Experience", "3D Video Stage", "Kids Trail Finder"]
      },
      zh: {
        name: "TinyTrails 趣味 404 探险页",
        desc: "充满活力的 #F16524 橙色全屏 404 体验：超大背景数字、中央 3D 放大镜角色循环视频、白色胶囊导航栏、滑出式菜单抽屉与儿童步道探索器。",
        tags: ["趣味 404", "3D 视频舞台", "儿童户外探索"]
      }
    }
  },

  t276: {
    slug: 'intelligentx',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "IntelligentX Enterprise AI",
        desc: "Nền tảng tự động hóa doanh nghiệp AI với video 3D toàn màn hình, hiệu ứng chữ lấp lánh ánh bạc (shimmering gradient text), viền sáng xoay tròn quanh nút CTA và bộ tính toán ROI quy trình tự hành.",
        tags: ["Enterprise AI", "Shimmer Text & Conic CTA", "ROI Simulator"]
      },
      en: {
        name: "IntelligentX Enterprise AI",
        desc: "Autonomous enterprise operations hero featuring a full-viewport 3D ambient video, animated silver-shimmer gradient headline, rotating conic-gradient CTA border, and a live workflow ROI simulator.",
        tags: ["Enterprise AI", "Shimmer Text & Conic CTA", "ROI Simulator"]
      },
      zh: {
        name: "IntelligentX 企业级智能引擎",
        desc: "IntelligentX 企业级 AI 自动化平台：全屏 3D 视频背景、动态流光渐变标题、旋转锥形光晕按钮以及实时工作流 ROI 模拟器。",
        tags: ["企业级 AI", "流光排版", "ROI 模拟器"]
      }
    }
  },

  t275: {
    slug: 'nike-atelier',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "O2 Moonish × Nike Cosmic",
        desc: "Showroom thời trang tương lai O2® Moonish × Nike Set 23: bệ trưng bày phát sáng xanh ngọc và đỏ hồng, thẻ thông số kính mờ bất đối xứng và bộ tùy biến màu sắc Cosmic Runner trực tiếp.",
        tags: ["Futuristic Footwear", "Dual Neon Studio", "Colorway Customizer"]
      },
      en: {
        name: "O2 Moonish × Nike Cosmic",
        desc: "O2® Moonish × Nike Set 23 futuristic footwear showroom with dual cyan-and-magenta neon studio lighting, asymmetric glassmorphic spec cards, and a live colorway customizer.",
        tags: ["Futuristic Footwear", "Dual Neon Studio", "Colorway Customizer"]
      },
      zh: {
        name: "O2 Moonish × Nike 未来鞋履展厅",
        desc: "O2® Moonish × Nike Set 23 未来主义概念鞋履展厅：青色与品红双色霓虹光效、非对称毛玻璃参数卡片以及实时配色定制器。",
        tags: ["未来概念鞋履", "双色霓虹灯效", "实时配色定制"]
      }
    }
  },

  t274: {
    slug: 'futuristic-canvas',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Neonmorphic Creator Studio",
        desc: "Sàn giao dịch nghệ thuật số NEONMORPHIC: bố cục Bento tối màu với viền neon cyan-tím phát sáng, khung kính 3D đa lớp và công cụ ước tính tiền bản quyền sáng tạo theo thời gian thực.",
        tags: ["Neonmorphic Bento", "3D Glass Layers", "Royalty Estimator"]
      },
      en: {
        name: "Neonmorphic Creator Studio",
        desc: "NEONMORPHIC digital art marketplace featuring a dark glassmorphic bento grid with glowing cyan-violet neon borders, layered 3D visual cards, and a live creator royalty estimator.",
        tags: ["Neonmorphic Bento", "3D Glass Layers", "Royalty Estimator"]
      },
      zh: {
        name: "Neonmorphic 霓虹拟态创作者市场",
        desc: "NEONMORPHIC 数字艺术与创作者市场：带青紫霓虹发光边框的暗色毛玻璃 Bento 网格、多层 3D 视觉卡片及实时版税收益估算器。",
        tags: ["霓虹拟态", "Bento 网格", "版税计算器"]
      }
    }
  },

  t273: {
    slug: 'endas-nfts',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "EnDasmu NFT Collectibles",
        desc: "Sàn sưu tầm nghệ thuật số EnDasmu: bộ sưu tập thẻ nhân vật 3D xếp lớp nghiêng góc nghệ thuật, dải thống kê đấu giá kính mờ và mô phỏng đặt giá thầu ETH trực tiếp.",
        tags: ["NFT Collectibles", "Tilted 3D Deck", "Live Bid Simulator"]
      },
      en: {
        name: "EnDasmu NFT Collectibles",
        desc: "EnDasmu digital collectibles marketplace featuring a tilted 3D character art deck, frosted glassmorphic auction telemetry ribbon, and an interactive ETH bid simulator.",
        tags: ["NFT Collectibles", "Tilted 3D Deck", "Live Bid Simulator"]
      },
      zh: {
        name: "EnDasmu 数字藏品交易平台",
        desc: "EnDasmu 3D 数字艺术藏品平台：倾斜叠放的 3D 角色卡片组、毛玻璃拍卖数据统计条以及交互式 ETH 实时竞价模拟器。",
        tags: ["NFT 数字藏品", "3D 倾斜卡组", "实时竞价模拟"]
      }
    }
  },

  t272: {
    slug: 'reload-creat',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Reload Creative Case Study",
        desc: "Hồ sơ năng lực agency thương hiệu Reload Creative: lưới editorial sáng màu kết hợp khối nhấn cam rực rỡ #FF5319, bảng phân tích chiến lược nhận diện và bộ cấu hình phạm vi dự án tương tác.",
        tags: ["Branding Agency", "Swiss Editorial Grid", "Scope Configurator"]
      },
      en: {
        name: "Reload Creative Case Study",
        desc: "Reload Creative branding agency showcase combining a crisp daylight Swiss editorial grid with vibrant #FF5319 orange accent blocks and an interactive project scope configurator.",
        tags: ["Branding Agency", "Swiss Editorial Grid", "Scope Configurator"]
      },
      zh: {
        name: "Reload Creative 品牌设计机构案例",
        desc: "Reload Creative 品牌与视觉识别案例展示：明亮瑞士网格排版搭配鲜艳 #FF5319 橙色强调色块，内置交互式项目范围配置器。",
        tags: ["品牌设计机构", "瑞士网格排版", "项目配置器"]
      }
    }
  },

  t271: {
    slug: 'interface-conce',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Stellar Amenities Orbital",
        desc: "Kiến trúc trạm không gian Stellar Amenities: khung nhìn vòm kính phi thuyền nhìn ra hành tinh phát sáng, HUD điều khiển sinh thái quỹ đạo và bộ chọn phân khu cư trú tương tác.",
        tags: ["Space Architecture", "Orbital Viewport HUD", "Habitat Selector"]
      },
      en: {
        name: "Stellar Amenities Orbital",
        desc: "Stellar Amenities orbital architecture portal featuring a panoramic spacecraft observation dome, precision telemetry HUD overlays, and an interactive habitat deck selector.",
        tags: ["Space Architecture", "Orbital Viewport HUD", "Habitat Selector"]
      },
      zh: {
        name: "Stellar Amenities 轨道空间建筑",
        desc: "Stellar Amenities 太空建筑与轨道栖息地门户：全景飞船观测穹顶、精密遥测 HUD 叠加层与交互式居住舱段选择器。",
        tags: ["太空建筑", "轨道观测 HUD", "舱段选择器"]
      }
    }
  },

  t267: {
    slug: 'guardnet-benefits',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Guardnet Cyber Defense",
        desc: "Hệ thống phòng thủ an ninh mạng chủ động trên nền đen #000000: lưới 3 cột нейтрал-950 với quầng sáng xanh #1e3a8a, video lõi bảo mật trung tâm hòa sắc đáy và bộ mô phỏng kiểm tra gói tin eBPF độ trễ bằng không.",
        tags: ["Cybersecurity", "Zero-Bandwidth eBPF", "Dark Bento Grid"]
      },
      en: {
        name: "Guardnet Cyber Defense",
        desc: "Autonomous enterprise cybersecurity showcase on a pure black #000000 canvas featuring a 3-column neutral-950 bento grid with ambient #1e3a8a radial glow blobs, a center seamless looping security core video, and an interactive eBPF packet inspection simulator.",
        tags: ["Cybersecurity", "Zero-Bandwidth eBPF", "Dark Bento Grid"]
      },
      zh: {
        name: "Guardnet Cyber Defense",
        desc: "Guardnet 企业级主动网络安全展示：纯黑 #000000 画布、带深蓝环境光晕的三栏暗色网格、中央无缝循环安全核心视频以及交互式零带宽损耗 eBPF 流量检测模拟器。",
        tags: ["网络安全", "零带宽损耗", "暗黑网格"]
      }
    }
  },
  t266: {
    slug: 'axion-about',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Axion Creative Studio",
        desc: "Giới thiệu studio sáng tạo chiến lược Axion trên nền trắng biên tập #FFFFFF với điểm nhấn cam #F26522: lưới 3 cột bất đối xứng (26% - khoảng trắng - 48%), hai khung hình nhiếp ảnh studio và ma trận năng lực thương hiệu tương tác.",
        tags: ["Editorial Agency", "Asymmetric Grid", "Strategy Studio"]
      },
      en: {
        name: "Axion Creative Studio",
        desc: "Clean white #FFFFFF editorial agency introduction with #F26522 orange accents, an asymmetrical 3-column desktop grid (26% | 1fr whitespace | 48%), dual studio photography plates, and an interactive practice discipline matrix.",
        tags: ["Editorial Agency", "Asymmetric Grid", "Strategy Studio"]
      },
      zh: {
        name: "Axion Creative Studio",
        desc: "Axion 策略创意工作室纯白杂志风介绍页：#F26522 活力橙点缀、26%-留白-48% 三栏非对称网格、双工作室摄影画幅与交互式品牌能力矩阵。",
        tags: ["创意机构", "非对称排版", "品牌策略"]
      }
    }
  },
  t265: {
    slug: 'wellness-balance',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "TerraElix Botanical Supplements",
        desc: "Trang đích thực phẩm bổ sung thảo dược TerraElix: tiêu đề DM Sans cỡ lớn trên nền thiên nhiên toàn màn hình, viên nang thảo mộc nổi, băng chuyền 4 công thức thích nghi (Ashwagandha, Rhodiola, Reishi, Lion's Mane) và bài trắc nghiệm cá nhân hóa 60 giây.",
        tags: ["Plant Supplements", "Adaptogen Carousel", "Nature Wellness"]
      },
      en: {
        name: "TerraElix Botanical Supplements",
        desc: "Plant-based adaptogen supplement hero pairing a full-bleed nature backdrop and floating botanical capsule artwork with a 3-panel bottom bar, 4-formula interactive carousel, +14K community metric, and a 60-second formula matcher.",
        tags: ["Plant Supplements", "Adaptogen Carousel", "Nature Wellness"]
      },
      zh: {
        name: "TerraElix Botanical Supplements",
        desc: "TerraElix 草本适应原营养胶囊首屏：全屏自然森林背景、悬浮草本胶囊视觉、底部三栏式 4 配方轮播切换器、+14K 用户指标与 60 秒个性化配方测评。",
        tags: ["草本营养", "适应原轮播", "自然健康"]
      }
    }
  },
  t264: {
    slug: 'nexacore-control',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "NexaCore Operational Control",
        desc: "Bố cục so sánh điều hành 3 cột trên nền trắng tinh khiết #FFFFFF với chữ tím than #1a0b54: 5 thẻ áp lực thủ công bên trái, cổng video tròn xoay trung tâm phóng đại 160% và 5 thẻ kiểm soát chiến lược bên phải kèm thanh trượt chẩn đoán tải công việc.",
        tags: ["Operational Control", "3-Column Comparison", "Circular Video Portal"]
      },
      en: {
        name: "NexaCore Operational Control",
        desc: "Executive operational clarity showcase on pure white #FFFFFF with #1a0b54 deep indigo typography, contrasting 5 'Running on Manual Effort' cards against 5 'Running with Control' cards around a 300px circular HLS video portal.",
        tags: ["Operational Control", "3-Column Comparison", "Circular Video Portal"]
      },
      zh: {
        name: "NexaCore Operational Control",
        desc: "NexaCore 运营控制对比展示：纯白 #FFFFFF 画布搭配 #1a0b54 深靛蓝排版，左侧 5 张手动内耗痛点卡片与右侧 5 张全局掌控优势卡片环绕中央 300px 圆形视频门户。",
        tags: ["运营管理", "三栏对比", "圆形视频门户"]
      }
    }
  },
  t263: {
    slug: 'rocket-pricing',
    cat: 'education',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Rocket AI Course & Templates Pricing",
        desc: "Bảng giá khóa học thiết kế AI & bộ mẫu Lovable trên nền đen #000000: hiệu ứng viền sáng SpotlightBorder 1px bám theo con trỏ chuột giữa gói Course ($159) và gói Best Value Course + Lovable Templates ($239) kèm công cụ tính ROI.",
        tags: ["Spotlight Border", "SaaS Pricing", "Lovable Templates"]
      },
      en: {
        name: "Rocket AI Course & Templates Pricing",
        desc: "High-contrast #000000 pricing showcase featuring cursor-tracking 1px radial SpotlightBorder cards comparing the AI Design Course ($159) and All-Access Lovable Templates bundle ($239), complete with a launch velocity ROI estimator.",
        tags: ["Spotlight Border", "SaaS Pricing", "Lovable Templates"]
      },
      zh: {
        name: "Rocket AI Course & Templates Pricing",
        desc: "Rocket AI 设计课程与 Lovable 模板定价展示：纯黑 #000000 背景搭配鼠标跟随 1px 聚光灯描边双栏卡片（$159 课程版 vs $239 全通版）及项目交付投产比计算器。",
        tags: ["聚光灯描边", "SaaS定价", "模板工作流"]
      }
    }
  },
  t262: {
    slug: 'no-code-waitlist',
    cat: 'communication',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Asme No-Code AI Waitlist",
        desc: "Trang đích danh sách chờ ứng dụng AI không cần code Asme: thanh điều hướng kính lỏng .liquid-glass, tiêu đề Instrument Serif trên nền video HLS tối giản, nút Join waitlist biến hình thành ô nhập email gõ chữ tự động và khung video sản phẩm 16:9.",
        tags: ["Liquid Glass", "Waitlist Morph", "Instrument Serif"]
      },
      en: {
        name: "Asme No-Code AI Waitlist",
        desc: "Atmospheric dark waitlist hero for the Asme no-code AI app builder combining specular .liquid-glass navigation, Instrument Serif display typography, an inline morphing waitlist email bar, and a 16:9 live workspace preview frame.",
        tags: ["Liquid Glass", "Waitlist Morph", "Instrument Serif"]
      },
      zh: {
        name: "Asme No-Code AI Waitlist",
        desc: "Asme 零代码 AI 应用构建器候补名单首屏：液态玻璃导航栏、Instrument Serif 衬线大标题、点击展开的动态候补邮箱输入框与 16:9 实时工作区视频预览框。",
        tags: ["液态玻璃", "候补名单交互", "衬线排版"]
      }
    }
  },
  t261: {
    slug: 'mufi-aba-scheduler',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Mufi Smart ABA Scheduler",
        desc: "Nền tảng tự động hóa lịch trị liệu ABA Mufi trên nền tím obsidian #0d0718 với hai vòng sáng neon hổ phách - thạch anh tím: bảng điều khiển Bento 2 cột quản lý ca hẹn Wilson Rhiel Madsen và ghi nhật ký phiên trực tiếp theo thời gian thực.",
        tags: ["ABA Healthcare SaaS", "Dual Neon Bento", "Session Telemetry"]
      },
      en: {
        name: "Mufi Smart ABA Scheduler",
        desc: "Automated ABA therapy scheduling and clinical data-logging SaaS on an obsidian-violet #0d0718 canvas featuring dual amber-and-amethyst neon light rings and an interactive 2-column Bento appointment & trial prompt workspace.",
        tags: ["ABA Healthcare SaaS", "Dual Neon Bento", "Session Telemetry"]
      },
      zh: {
        name: "Mufi Smart ABA Scheduler",
        desc: "Mufi 智能 ABA 康复排班与临床记录 SaaS 平台：黑曜石紫背景配琥珀金与紫水晶双霓虹光环，以及双栏预约管理与实时干预提示记录 Bento 面板。",
        tags: ["医疗排班SaaS", "双色霓虹Bento", "临床数据记录"]
      }
    }
  },
  t260: {
    slug: 'bloodhound-outlands-tracker',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Apex Bloodhound Outlands Tracker",
        desc: "Hồ sơ nhân vật chiến thuật Bloodhound (Technological Tracker) trên bố cục 3 cột tương phản: hai cột bên màu giấy kem #f5f3ef kẹp cột trụ đỏ thẫm #a8281c ở giữa, chuyển đổi nhân vật Mirage và bộ mô phỏng xung sonar Allfather Eye.",
        tags: ["Tactical Character", "Crimson Pillar Grid", "Sonar Telemetry"]
      },
      en: {
        name: "Apex Bloodhound Outlands Tracker",
        desc: "Three-column tactical legend dossier pairing warm off-white #f5f3ef outer wings with a full-bleed #a8281c crimson center pillar, interactive Bloodhound/Mirage roster switching, ability breakdown, and an Allfather Eye sonar cone simulator.",
        tags: ["Tactical Character", "Crimson Pillar Grid", "Sonar Telemetry"]
      },
      zh: {
        name: "Apex Bloodhound Outlands Tracker",
        desc: "《Apex》寻血猎犬战术角色档案：米白双翼搭配中央深红立柱三栏布局，支持幻象角色切换、战术/被动/终极技能解析与全父之眼声呐扫描模拟器。",
        tags: ["战术角色档案", "深红立柱排版", "声呐遥测模拟"]
      }
    }
  },
  t258: {
    slug: 'foxico-indonesia-expedition',
    cat: 'entertainment',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Foxico Indonesia Expedition",
        desc: "Trang khám phá quần đảo núi lửa Indonesia của Foxico: đỉnh núi lửa hoàng hôn trên ruộng bậc thang mờ sương, thanh timeline dọc 01/04, bộ 3 thẻ điểm đến (Buddha temple Thailand, Broken Beach Bali, Kerala) và bộ lập lịch trình mùa leo núi.",
        tags: ["Archipelago Travel", "Destination Slider", "Volcano Twilight"]
      },
      en: {
        name: "Foxico Indonesia Expedition",
        desc: "Twilight archipelago expedition showcase for Foxico featuring a volcanic ridge backdrop, vertical 01/04 chapter timeline, interactive 3-card destination slider (Thailand, Broken Beach Bali, Kerala), and a seasonal summit traverse planner.",
        tags: ["Archipelago Travel", "Destination Slider", "Volcano Twilight"]
      },
      zh: {
        name: "Foxico Indonesia Expedition",
        desc: "Foxico 印度尼西亚火山群岛探险模板：暮色火山梯田背景、左侧 01/04 垂直章节时间轴、右侧泰国佛寺/巴厘岛破碎海滩/喀拉拉邦三卡片滑块与登山季规划器。",
        tags: ["群岛探险旅行", "目的地卡片滑块", "暮色火山"]
      }
    }
  },
  t256: {
    slug: 'feathers-atlas',
    cat: 'education',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Feather Atlas Ornithology",
        desc: "Bách khoa toàn thư điểu học tương tác 3D trên nền giấy kem tự nhiên #F6F4EC: bảng phân loại loài bên trái, sân khấu xoay 360° chim bói cá Alcedo atthis & chim đầu rìu Upupa epops ở giữa cùng hồ sơ giải phẫu lông vũ ánh kim bên phải.",
        tags: ["3D Ornithology","Natural History","Interactive Atlas"]
      },
      en: {
        name: "Feather Atlas Ornithology",
        desc: "Three-column natural-history ornithology encyclopedia on a warm ivory #F6F4EC canvas featuring a species taxonomy sidebar, interactive 360° Kingfisher (Alcedo atthis) & Hoopoe specimen viewer, and structural plumage traits dossier.",
        tags: ["3D Ornithology","Natural History","Interactive Atlas"]
      },
      zh: {
        name: "Feather Atlas Ornithology",
        desc: "自然历史鸟类学三栏交互百科全书：暖白画布、左侧鸟类分类索引、中央翠鸟与戴胜 360° 标本观察台以及右侧羽毛微观结构档案。",
        tags: ["3D鸟类百科","自然历史","交互图鉴"]
      }
    }
  },
  t255: {
    slug: 'koru-tech-footer',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Koru Tech Horizon Grid",
        desc: "Kiến trúc hạ tầng mạng biên doanh nghiệp Koru Tech trên nền đen ngọc lục bảo #030D0B: bố cục 12 cột bất đối xứng, video lưới phối cảnh 3D phát sáng #0BE3AE và chữ viền SVG KORU TECH khổng lồ phản chiếu trên đường chân trời.",
        tags: ["Emerald Grid","Enterprise Edge","Horizon Wordmark"]
      },
      en: {
        name: "Koru Tech Horizon Grid",
        desc: "Enterprise edge infrastructure showcase on an obsidian-emerald #030D0B canvas combining a 12-column architectural grid, glowing perspective-grid horizon video, and an oversized outlined KORU TECH SVG wordmark with mirror reflection.",
        tags: ["Emerald Grid","Enterprise Edge","Horizon Wordmark"]
      },
      zh: {
        name: "Koru Tech Horizon Grid",
        desc: "Koru Tech 企业级边缘网络基础设施展示：深邃翡翠黑画布、12列非对称网格、发光透视网格视频与地平线巨幅描边 KORU TECH 镜像字标。",
        tags: ["翡翠透视网格","边缘计算","地平线字标"]
      }
    }
  },
  t254: {
    slug: 'visual-hero',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "MicroVisuals Liquid Hero",
        desc: "Studio sáng tạo hình ảnh tức thì MicroVisuals: thanh điều hướng và nút bấm kính lỏng .liquid-glass có viền phản xạ ánh sáng, tiêu đề chữ nghiêng Instrument Serif quy mô lớn trên nền video boomerang lặp mượt.",
        tags: ["Liquid Glass","Instrument Serif","Boomerang Video"]
      },
      en: {
        name: "MicroVisuals Liquid Hero",
        desc: "High-impact visual creation hero pairing a giant italic Instrument Serif display headline and specular .liquid-glass pill navigation over a full-bleed boomerang video loop and interactive creative direction synthesizer.",
        tags: ["Liquid Glass","Instrument Serif","Boomerang Video"]
      },
      zh: {
        name: "MicroVisuals Liquid Hero",
        desc: "MicroVisuals 视觉创作工作室英雄区：巨幅斜体 Instrument Serif 标题、高光液态玻璃胶囊导航栏与全屏无缝循环视频背景。",
        tags: ["液态玻璃","衬线排版","无缝视频"]
      }
    }
  },
  t253: {
    slug: 'vaultshield',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "VaultShield Biometric Vault",
        desc: "Trình quản lý mật khẩu & két sắt sinh trắc học không lưu trữ khóa VaultShield: tiêu đề tích hợp biểu tượng ổ khóa & vân tay kính mờ ngay trong dòng chữ, huy hiệu ưu đãi 50% tím #7342E2 và bộ tạo khóa Argon2id trực tiếp.",
        tags: ["Cybersecurity","Inline Icon Typography","Password Vault"]
      },
      en: {
        name: "VaultShield Biometric Vault",
        desc: "Zero-knowledge password manager and biometric security showcase featuring inline frosted-glass LockKeyhole and Fingerprint badges embedded directly inside the display typography, a #7342E2 lifetime promo pill, and a live entropy key generator.",
        tags: ["Cybersecurity","Inline Icon Typography","Password Vault"]
      },
      zh: {
        name: "VaultShield Biometric Vault",
        desc: "VaultShield 零知识生物识别密码保险库：标题内嵌毛玻璃锁孔与指纹图标徽章、紫色终身优惠胶囊与实时高熵密钥生成器。",
        tags: ["网络安全","内嵌图标排版","密码管理"]
      }
    }
  },
  t252: {
    slug: 'nimbusos-footer',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "NimbusOS Cloud Growth",
        desc: "Nền tảng tăng trưởng số toàn diện NimbusOS: phân đoạn hero bầu trời xanh chàm #6E77DF kèm thanh đăng ký email viên nang nổi, nối tiếp tầng sàn sọc phối cảnh đỡ thẻ trắng bo góc 32px chứa bảng chỉ số ROI và sơ đồ 5 cột.",
        tags: ["Cloud SaaS","Indigo Sky Hero","Elevated Footer Card"]
      },
      en: {
        name: "NimbusOS Cloud Growth",
        desc: "All-in-one founder growth platform combining an indigo sky hero stage and pill email capture bar with a perspective-striped floor supporting an elevated 32px white 5-column architecture card.",
        tags: ["Cloud SaaS","Indigo Sky Hero","Elevated Footer Card"]
      },
      zh: {
        name: "NimbusOS Cloud Growth",
        desc: "NimbusOS 现代数字增长云平台：靛蓝天空英雄区配胶囊邮件订阅栏，下方透视条纹地面托起 32px 圆角纯白五列架构卡片。",
        tags: ["云端SaaS","靛蓝天空","悬浮页脚卡"]
      }
    }
  },
  t251: {
    slug: 'innovation-lab',
    cat: 'entertainment',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "VortxLab Spatial Creations",
        desc: "Phòng thí nghiệm thế giới tương tác V O R T X (VortxLab Creations): nút bấm vát 8 góc .btn-cut bằng clip-path polygon, chữ V O R T X giãn cách 0.4em và video cánh bướm bay về phía mặt trời tím trên thung lũng núi.",
        tags: ["Octagonal UI","Spatial World","Fullscreen Video"]
      },
      en: {
        name: "VortxLab Spatial Creations",
        desc: "Full-screen spatial innovation lab for VortxLab Creations (V O R T X) featuring octagonal polygon-clipped .btn-cut controls, 0.4em tracked header typography, and a cinematic purple-sun mountain valley video stage.",
        tags: ["Octagonal UI","Spatial World","Fullscreen Video"]
      },
      zh: {
        name: "VortxLab Spatial Creations",
        desc: "VortxLab (V O R T X) 空间创新实验室：八角形 clip-path 裁切按钮、宽字距顶栏字标与紫日山谷蝴蝶全屏视频背景。",
        tags: ["八角裁切按钮","空间交互","全屏视频"]
      }
    }
  },
  t250: {
    slug: 'laila-sakura-creator',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Laila Ouali Sakura Dev",
        desc: "Portfolio lập trình viên sáng tạo & thiết kế giao diện anime neon hồng anh đào LAILA OUALI: cổng tròn phát sáng #FF2E93 đóng khung chân dung cyberpunk, huy hiệu quạt giấy sakura 60fps, dải tính năng 01–03 và phòng lab chuyển đổi công nghệ React/WebGL.",
        tags: ["Neon Sakura","Creative Developer","Anime Cyberpunk UI"]
      },
      en: {
        name: "Laila Ouali Sakura Dev",
        desc: "Midnight violet and neon magenta-pink creator portfolio for Laila Ouali featuring a glowing circular sakura portal portrait, 60fps folding-fan shader badge, 01–03 engineering pillars, and interactive React/WebGL stack inspector.",
        tags: ["Neon Sakura","Creative Developer","Anime Cyberpunk UI"]
      },
      zh: {
        name: "Laila Ouali Sakura Dev",
        desc: "Laila Ouali 霓虹樱花全栈创意开发者作品集：发光品红圆环肖像门户、樱花折扇徽章、01-03 核心能力栏与 React/WebGL 技术栈切换。",
        tags: ["霓虹樱花","创意开发者","动漫赛博风"]
      }
    }
  },
  t249: {
    slug: 'layla-astrology-wiki',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Rtawahist Layla Compendium",
        desc: "Cổng thông tin chiêm tinh học & hồ sơ nhân vật Rtawahist Layla trên nền xanh đêm điểm vàng kim #F4D06F: chân dung vòng sao astrolabe, bảng chuyển đổi 2 nhân cách (Sinh viên thức trắng / Nhà chiêm tinh mộng du) và phòng trưng bày 3 khung tranh thiên văn.",
        tags: ["Anime Character Wiki","Celestial Astrolabe","Interactive Lore"]
      },
      en: {
        name: "Rtawahist Layla Compendium",
        desc: "Nocturnal indigo-and-gold character compendium for Rtawahist scholar Layla featuring an ornate astrolabe portrait frame, dual-persona lore switcher (Awake Student vs Starlight Somnambulist), and 3-frame celestial art gallery.",
        tags: ["Anime Character Wiki","Celestial Astrolabe","Interactive Lore"]
      },
      zh: {
        name: "Rtawahist Layla Compendium",
        desc: "梨多梵谛学者莱依拉星象图鉴与角色设定集：夜空蓝金配色、星盘肖像画框、双人格档案切换与三联星光插画画廊。",
        tags: ["动漫角色百科","星盘美学","双人格交互"]
      }
    }
  },
  t248: {
    slug: 'hello-illustrator-folio',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Hello 3D Illustrator Folio",
        desc: "Portfolio họa sĩ minh họa nhân vật 3D & thiết kế bao bì đa ngành trên nền đỏ son #D9232E và giấy kem #FAF6F0: poster PORT FOLIO với nhân vật đất sét 3D cầm sổ vẽ, hồ sơ HELLO! CV trực quan và bộ lọc dự án bìa sách thiếu nhi, hũ mứt & gian hàng sự kiện.",
        tags: ["3D Character Art","Book & Packaging","Illustrator Portfolio"]
      },
      en: {
        name: "Hello 3D Illustrator Folio",
        desc: "Multi-discipline 3D character illustrator and packaging designer portfolio pairing a crimson PORT FOLIO cover stage and 3D clay mascot with a cream HELLO! resume dossier and filterable book-cover, jar-label, and pop-up booth spreads.",
        tags: ["3D Character Art","Book & Packaging","Illustrator Portfolio"]
      },
      zh: {
        name: "Hello 3D Illustrator Folio",
        desc: "3D 角色插画与包装设计师多学科作品集：绯红封面海报配 3D 黏土男孩吉祥物、HELLO! 奶油白简历档案以及童书封面、果酱包装与快闪展位筛选。",
        tags: ["3D角色插画","包装与书籍","插画师作品集"]
      }
    }
  },
  t247: {
    slug: 'rome-explorer',
    cat: 'entertainment',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Rome Eternal City Explorer",
        desc: "Cổng khám phá kiến trúc thành Rome hoàng hôn theo phong cách kính không gian Spatial OS: thanh điều hướng viên nang trong suốt trên nền đấu trường Colosseum rực nắng, tiêu đề ROME cổ điển và băng chuyền 4 thẻ kính (Đài phun nước Trevi, Pantheon, Vatican, Spanish Steps).",
        tags: ["Spatial Glass UI","Rome Travel","3D Card Carousel"]
      },
      en: {
        name: "Rome Eternal City Explorer",
        desc: "Spatial glass travel guide to Rome set against a golden-hour Colosseum panorama: floating macOS-inspired glass pill navigation, Cinzel display typography, and an interactive 4-card monument carousel (Trevi Fountain, Pantheon, St. Peter's Dome, Spanish Steps).",
        tags: ["Spatial Glass UI","Rome Travel","3D Card Carousel"]
      },
      zh: {
        name: "Rome Eternal City Explorer",
        desc: "罗马永恒之城空间玻璃旅游指南：黄金时刻斗兽场全景背景、悬浮毛玻璃胶囊导航栏与四张古迹卡片轮播（特莱维喷泉、万神殿、圣彼得大教堂、西班牙阶梯）。",
        tags: ["空间毛玻璃","罗马旅游","古迹卡片轮播"]
      }
    }
  },
  t246: {
    slug: 'quickcam-ui-ux',
    cat: 'education',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "QuickCam UI vs UX Studio",
        desc: "Hệ thống so sánh trực quan UI vs UX trên ứng dụng thương mại điện tử máy ảnh QuickCam: bảng trái là giao diện UI Dark Mode hoàn chỉnh màu đen cam #FF6B00, bảng phải là sơ đồ UX Wireframe & luồng người dùng đồng bộ theo thời gian thực khi chọn máy ảnh Canon EOS 4000D hoặc đèn Nanlite.",
        tags: ["UI vs UX Study","Camera E-Commerce","Interactive Wireframe"]
      },
      en: {
        name: "QuickCam UI vs UX Studio",
        desc: "Interactive UI vs UX architectural comparison showcase featuring the high-fidelity dark-mode QuickCam camera store (#FF6B00 accent) synchronized in real time with its annotated UX wireframe user-flow blueprint.",
        tags: ["UI vs UX Study","Camera E-Commerce","Interactive Wireframe"]
      },
      zh: {
        name: "QuickCam UI vs UX Studio",
        desc: "QuickCam 相机电商 UI 与 UX 实时对比教学展示：左侧深色高保真相机商城界面与右侧 UX 线框图及用户转化流程图实时联动。",
        tags: ["UI与UX对比","相机电商","交互式线框图"]
      }
    }
  },
  t245: {
    slug: 'mind-body-healing',
    cat: 'education',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Aurelia Mind-Body Healing",
        desc: "Trang chủ khu nghỉ dưỡng trị liệu tâm-thể tự nhiên trên nền video toàn màn hình: hiệu ứng kính lỏng viền sáng mask-composite, huy hiệu 4 avatar xếp chồng, thanh điều hướng viên nang nổi và cụm chấm tam giác 48 giờ tư vấn ban đầu.",
        tags: ["Liquid Glass","Holistic Wellness","Video Hero"]
      },
      en: {
        name: "Aurelia Mind-Body Healing",
        desc: "Full-viewport holistic wellness and mind-body healing showcase featuring a looping nature video backdrop, 1px mask-composite liquid-glass pills, overlapping 4-avatar social proof badge, and triangular/checkerboard dot telemetry clusters.",
        tags: ["Liquid Glass","Holistic Wellness","Video Hero"]
      },
      zh: {
        name: "Aurelia Mind-Body Healing",
        desc: "全屏自然疗愈与身心健康中心主页：循环视频背景、1px 液态玻璃胶囊导航、四头像重叠徽章与几何点阵数据栏。",
        tags: ["液态玻璃","身心疗愈","全屏视频"]
      }
    }
  },
  t244: {
    slug: 'stark-minimal-footer',
    cat: 'communication',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "EngineTech Propulsion",
        desc: "Chuyên trang công nghệ động cơ đẩy vũ trụ EngineTech chuẩn Stark Minimal đen-trắng tuyệt đối: bảng chuyển đổi thông số động cơ Hall-effect & hạt nhân, dải chấm hạt 3 lớp trôi vô tận, lưới 4 cột và logo sóng cắt tròn quy mô lớn.",
        tags: ["Stark Minimal","Aerospace","Dotted Footer"]
      },
      en: {
        name: "EngineTech Propulsion",
        desc: "Monochrome black-and-white aerospace propulsion showcase for EngineTech featuring an interactive orbital thruster telemetry switcher above a signature stark minimal footer with a 3-layer drifting radial-dot band and wave-clipped circular emblem.",
        tags: ["Stark Minimal","Aerospace","Dotted Footer"]
      },
      zh: {
        name: "EngineTech Propulsion",
        desc: "EngineTech 航天推进技术极简黑白展示页：霍尔与核热推进器遥测切换、三层漂移点阵带与巨幅波浪裁切圆形徽标页脚。",
        tags: ["极简黑白","航空航天","点阵页脚"]
      }
    }
  },
  t243: {
    slug: 'rocket-cta',
    cat: 'education',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "UI Rocket & Velorah AI",
        desc: "Nền tảng học thiết kế & xây dựng sản phẩm AI UI Rocket tích hợp cửa sổ đôi kính lỏng: khung trái là trợ lý chat AI Vibe Design tương tác trực tiếp, khung phải là bản xem trước trang web hàng không vũ trụ Velorah® chạy video thực.",
        tags: ["Split Dashboard","Liquid Glass","AI Course"]
      },
      en: {
        name: "UI Rocket & Velorah AI",
        desc: "Split-layout AI product and design course hero pairing a high-converting headline with a liquid-glass dual dashboard containing an interactive Vibe Design AI coach chat and a live video-backed Velorah® aviation preview.",
        tags: ["Split Dashboard","Liquid Glass","AI Course"]
      },
      zh: {
        name: "UI Rocket & Velorah AI",
        desc: "UI Rocket AI 设计课程分屏英雄区：左侧高转化标题与右侧液态玻璃双栏仪表盘，内含 Vibe Design AI 互动聊天与 Velorah® 实时视频预览。",
        tags: ["分屏仪表盘","液态玻璃","AI课程"]
      }
    }
  },
  t242: {
    slug: 'radial-diagram',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Alex West Radial Studio",
        desc: "Showcase phương pháp xây dựng thương hiệu toàn diện trên nền tối #0f0f0f: chân dung nhà sáng lập Alex West đen trắng với 10 ô vuông pixel glitch trắng cùng sơ đồ tròn SVG tương tác 3 trục (Websites 215°, Brands 335°, UI/UX Design 110°).",
        tags: ["Radial SVG","Glitch Portrait","Brand Studio"]
      },
      en: {
        name: "Alex West Radial Studio",
        desc: "Minimalist dark branding agency showcase pairing a grayscale pixel-glitch founder portrait and editorial quote by Alex West with an interactive SVG radial circle diagram across Websites (215°), Brands (335°), and UI/UX Design (110°).",
        tags: ["Radial SVG","Glitch Portrait","Brand Studio"]
      },
      zh: {
        name: "Alex West Radial Studio",
        desc: "Alex West 极简深色品牌工作室展示：黑白像素故障创始人肖像配以三轴交互式 SVG 径向圆图（网站 215°、品牌 335°、UI/UX 110°）。",
        tags: ["径向图表","像素故障","品牌设计"]
      }
    }
  },
  t241: {
    slug: 'portfolio-about',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Kaelen 3D Scroll Portfolio",
        desc: "Portfolio đạo diễn chuyển động 3D trên nền đen sâu #0C0C0C: 4 vật thể 3D nổi ở 4 góc màn hình, tiêu đề ABOUT ME gradient kim loại font Kanit, hiệu ứng sáng dần từng ký tự theo cuộn trang và nút CONTACT ME dải màu neon đa điểm.",
        tags: ["Scroll Reveal","3D Corner Objects","Kanit Typography"]
      },
      en: {
        name: "Kaelen 3D Scroll Portfolio",
        desc: "High-contrast dark 3D motion portfolio featuring four floating 3D corner objects, metallic gradient Kanit display typography, progressive character-by-character scroll-opacity illumination, and a multi-stop neon contact pill.",
        tags: ["Scroll Reveal","3D Corner Objects","Kanit Typography"]
      },
      zh: {
        name: "Kaelen 3D Scroll Portfolio",
        desc: "深黑高对比 3D 动态设计作品集：四角悬浮 3D 几何体、金属渐变 Kanit 标题、逐字滚动点亮段落与霓虹多色胶囊按钮。",
        tags: ["逐字点亮","3D悬浮","创意作品集"]
      }
    }
  },
  t240: {
    slug: 'strata-ai',
    cat: 'communication',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Strata Grounded AI",
        desc: "Trang chủ nền tảng mô hình AI doanh nghiệp Strata: nền tối lưới vuông #0d0c11, tiêu đề nhấn màu xanh bạc hà #bdf7ee, video khối kính dữ liệu 3D isometric kết hợp 2 thẻ kính mờ nổi STRATA Index (+14.8%) và BASTION Red-Team.",
        tags: ["Enterprise AI","Isometric Data","Glass Cards"]
      },
      en: {
        name: "Strata Grounded AI",
        desc: "Enterprise AI foundation model landing page on a gridded #0d0c11 canvas featuring an isometric 3D glass data slabs video overlapped by floating STRATA Index benchmark and BASTION red-team telemetry glass cards.",
        tags: ["Enterprise AI","Isometric Data","Glass Cards"]
      },
      zh: {
        name: "Strata Grounded AI",
        desc: "Strata 企业级可信 AI 基础模型主页：网格深色画布、薄荷绿渐变标题、等轴测 3D 玻璃数据块视频与 STRATA Index / BASTION 悬浮毛玻璃卡片。",
        tags: ["企业级AI","3D数据块","毛玻璃卡片"]
      }
    }
  },
  t239: {
    slug: 'mythwood-sanctuary',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Mythwood Sanctuary",
        desc: "Cổng rừng cổ tích & biên niên sử Starlight Guild: minh họa cổng gỗ chạm khắc giữa rừng chiều tím, chim phượng hoàng xanh ngọc bay lượn trên bầu trời vàng ấm, thư viện cây cổ thụ Hollow Oak, vòng đá cổ ngữ phát sáng và bảng tương tác 3 ấn ký cổ ngữ.",
        tags: ["Fantasy Portal","Storybook UI","Woodland Lore"]
      },
      en: {
        name: "Mythwood Sanctuary",
        desc: "Enchanted woodland portal and Starlight Guild chronicle featuring a carved elder-oak archway, soaring teal-and-ember phoenix guardians, the Elder Tree Library, glowing runestone circle, and interactive rune sigil lore switcher.",
        tags: ["Fantasy Portal","Storybook UI","Woodland Lore"]
      },
      zh: {
        name: "Mythwood Sanctuary",
        desc: "奇幻森林传送门与星光公会编年史：雕花古橡木拱门、翱翔的青羽火凤、古树图书馆与发光符文石阵交互。",
        tags: ["奇幻门户","插画界面","符文交互"]
      }
    }
  },
  t238: {
    slug: 'playing-market-audio',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Playing Market Audio",
        desc: "Showroom tai nghe không dây phòng thu PLAYING / MARKET trên nền khung hồng đất terracotta và sân khấu đen tuyền phản chiếu gương: tai nghe kim loại Vàng Hồng (Oro Rosa), Xanh Đêm (Blue) và Tím Hoàng Gia (Púrpura), bộ chuyển màu 3D trực tiếp, 3 chế độ EQ DSP và củ loa Neodymium 50mm.",
        tags: ["Rose-Gold Audio","3D Headphones","E-Commerce"]
      },
      en: {
        name: "Playing Market Audio",
        desc: "Flagship wireless studio headphones showcase framed in warm terracotta-rose around a pitch-black reflective stage: interactive Rose-Gold, Midnight Blue, and Royal Purple 3D finish switcher, 3 DSP equalization modes, and 50mm copper-rose driver cutaway.",
        tags: ["Rose-Gold Audio","3D Headphones","E-Commerce"]
      },
      zh: {
        name: "Playing Market Audio",
        desc: "PLAYING / MARKET 旗舰无线监听耳机展厅：玫瑰金、午夜蓝与皇家紫 3D 配色实时切换、3 种 DSP 均衡模式与 50mm 铜金驱动单元。",
        tags: ["玫瑰金耳机","音频电商","3D展示"]
      }
    }
  },
  t237: {
    slug: 'dream-machu-picchu',
    cat: 'entertainment',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Dream Machu Expedition",
        desc: "Chuyên trang thám hiểm rừng mây Andes & thành cổ Machu Picchu tông xanh rừng già và vàng Inca: khung vòm đá rừng nhiệt đới nhìn ra đỉnh Huayna Picchu, timeline 5 lý do khám phá với khung ảnh xoay thoi 45° và bảng chọn lịch trình 4 tuyến Inca Trail.",
        tags: ["Machu Picchu","Diamond Grid","Andean Expedition"]
      },
      en: {
        name: "Dream Machu Expedition",
        desc: "Andean cloud-forest and Machu Picchu expedition showcase in deep rainforest emerald and Incan gold: mossy cliff arch hero with condor and llama, 5-node diamond photography timeline, and interactive 4-route Inca Trail itinerary selector.",
        tags: ["Machu Picchu","Diamond Grid","Andean Expedition"]
      },
      zh: {
        name: "Dream Machu Expedition",
        desc: "安第斯云雾森林与马丘比丘探险专题：深林绿与印加金配色、45度菱形摄影时间轴与4条印加古道行程交互切换。",
        tags: ["马丘比丘","菱形画廊","探险旅游"]
      }
    }
  },
  t236: {
    slug: 'japan-sunrise-tours',
    cat: 'entertainment',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Japan Sunrise Tours",
        desc: "Hành trình 10 ngày khám phá Nhật Bản mùa hoa anh đào qua 3 thành phố Osaka, Kyoto và Tokyo: bình minh sương sớm trên thung lũng núi với lữ khách kimono, 5 thẻ điểm nhấn dọc, timeline lịch trình Ngày 1–10 kèm ảnh thực tế và biểu mẫu đặt tour kính mờ trước tháp Chureito & núi Phú Sĩ.",
        tags: ["Japan Travel","Sakura Itinerary","Mountain Sunrise"]
      },
      en: {
        name: "Japan Sunrise Tours",
        desc: "10-day golden sunrise and sakura itinerary across Osaka, Kyoto, and Tokyo featuring a misty mountain dawn hero with kimono traveler, 5 vertical highlight cards, Days 1–10 visual timeline, and a frosted-glass Mount Fuji booking form.",
        tags: ["Japan Travel","Sakura Itinerary","Mountain Sunrise"]
      },
      zh: {
        name: "Japan Sunrise Tours",
        desc: "日本10日金色日出与樱花之旅（大阪·京都·东京）：晨雾山谷和服旅人主视觉、5张垂直精选卡片、1-10日时间轴与富士山玻璃拟态预订表单。",
        tags: ["日本旅游","樱花行程","日出山谷"]
      }
    }
  },
  t235: {
    slug: 'alpine-telemetry',
    cat: 'communication',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Alpine Ridge Telemetry",
        desc: "Bảng điều khiển viễn thám địa hình núi cao & sinh thái rừng thông ALPINE.OS: thanh bên trắng hiển thị chỉ số băng tan 13%, sân khấu tối 3D đỉnh núi phủ đường đồng mức độ cao phát sáng vàng cam - xanh lam, biểu đồ rừng thông chiều tà và bộ mô phỏng khí áp theo độ cao.",
        tags: ["3D Mountain Telemetry","Ecological Dashboard","Topographic UI"]
      },
      en: {
        name: "Alpine Ridge Telemetry",
        desc: "High-altitude mountain ridge telemetry and ecological analytics dashboard featuring a dual-tone white sidebar (13% Glacial Melt Index) and dark charcoal bento stage with 3D sunlit mountain elevation isolines, boreal pine canopy histogram, and altitude lapse simulator.",
        tags: ["3D Mountain Telemetry","Ecological Dashboard","Topographic UI"]
      },
      zh: {
        name: "Alpine Ridge Telemetry",
        desc: "高山山脊遥测与生态分析仪表盘：白底侧边栏冰川融化指数、3D 日照山峰等高线图、针叶林生物量直方图与海拔气压模拟器。",
        tags: ["3D山脉遥测","生态仪表盘","等高线可视化"]
      }
    }
  },
  t234: {
    slug: 'clothing-rail-dress-atelier',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Maestiq Dress Atelier",
        desc: "Showroom đầm dạ hội & atelier 3D tương tác vật lý lò xo dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và shadcn/ui: giá treo 10 mẫu đầm cao cấp (kèm 30 ảnh .webp tách nền 3 góc front/back/side cho lụa Mulberry 19-momme, đầm xếp ly 300 nếp sunray plissé, đầm nhung noir và blazer wool), kéo trượt móc treo, nhấc đầm xoay xem dáng lưng, tuỳ chọn móc treo (none/wood/matte), chọn size XS–L, giỏ hàng và 3 chương chất liệu atelier.",
        tags: ["3D Dress Rail","Đầm dạ hội Atelier","React + Tailwind v4"]
      },
      en: {
        name: "Maestiq Dress Atelier",
        desc: "An interactive 3D spring-physics eveningwear and dress atelier showroom built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and shadcn/ui: a 10-dress 3D rail bundled with 30 local 3-angle cutout WebP photographs (19-momme Mulberry silk slips, 300-fold sunray plissé, sculpted evening gowns, tailored virgin wool), inertia hanger sliding, 3D back-drape inspection modal, hanger material switcher, XS–L sizing, shopping bag and 3 textile chapters.",
        tags: ["3D Dress Rail","Eveningwear Atelier","React + Tailwind v4"]
      },
      zh: {
        name: "Maestiq Dress Atelier",
        desc: "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 shadcn/ui 构建的 3D 高定礼服衣架展厅：内置 10 款高定礼服与连衣裙的 30 张本地前/后/侧三视角 WebP 抠图（19 姆米桑蚕丝、300 褶太阳百褶、丝绒晚礼服等），支持物理滑动衣架、3D 提裙背部垂坠检视、衣架材质切换与购物袋。",
        tags: ["3D 礼服衣架","高定女装展厅","React + Tailwind v4"]
      }
    },
    specs: {
      vi: [
        ['Định dạng', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui (kèm dist/)'],
        ['Phiên bản', '1.0.0'],
        ['Gói tải', '1155.8 KB ZIP'],
        ['Tương tác', 'Giá treo quần áo 3D vật lý lò xo · xoay 3 góc nhìn · chọn size & giỏ hàng']
      ],
      en: [
        ['Format', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui (includes dist/)'],
        ['Version', '1.0.0'],
        ['Package', '1155.8 KB ZIP'],
        ['Interaction', '3D spring-physics clothing rail · 3-angle cutout rotation · bag & sizing']
      ],
      zh: [
        ['格式', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui（含 dist/）'],
        ['版本', '1.0.0'],
        ['下载包', '1155.8 KB ZIP'],
        ['交互', '3D 弹簧物理衣架 · 三视角旋转检视 · 尺码与购物袋']
      ]
    }
  },

  t233: {
    slug: 'clothing-rail-menswear',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Maestiq Menswear Rail",
        desc: "Showroom thời trang nam 3D tương tác vật lý lò xo dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và shadcn/ui: giá treo quần áo 3D (ClothingRailHero) gồm 10 mẫu áo (30 ảnh cutout 3 góc front/back/side), kéo lướt móc treo theo quán tính, nhấc áo khỏi giá để xoay 360° mặt trước/sau, chuyển đổi chế độ ảnh thật / vector-wood, lọc danh mục, chọn size S–XL, giỏ hàng tương tác và 3 chương chất liệu (240 GSM Jersey, 400 GSM Fleece, Scottish Lambswool).",
        tags: ["3D Clothing Rail","Thời trang nam","React + Tailwind v4"]
      },
      en: {
        name: "Maestiq Menswear Rail",
        desc: "An interactive 3D spring-physics menswear clothing rail storefront built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and shadcn/ui: a tactile 10-piece 3D clothing rail (30 front/back/side cutout WebPs) with inertia hanger sliding, 360° lift-off detail inspection, photo vs. vector-wood mode toggle, category filtering, S–XL size selection, interactive shopping bag and 3 material chapters (240 GSM Jersey, 400 GSM Fleece, Scottish Lambswool).",
        tags: ["3D Clothing Rail","Menswear Showroom","React + Tailwind v4"]
      },
      zh: {
        name: "Maestiq Menswear Rail",
        desc: "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 shadcn/ui 构建的 3D 弹簧物理男装衣架展厅：包含 10 款单品（30 张前/后/侧三视角透明抠图）、惯性滑动衣架、360° 提衣正反检视弹窗、实拍/木纹矢量双模式切换、尺码与购物袋交互及三大面料工艺章节。",
        tags: ["3D 物理衣架","男装展厅","React + Tailwind v4"]
      }
    },
    specs: {
      vi: [
        ['Định dạng', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui (kèm dist/)'],
        ['Phiên bản', '1.0.0'],
        ['Gói tải', '170.0 KB ZIP'],
        ['Tương tác', 'Giá treo quần áo 3D vật lý lò xo · xoay 3 góc nhìn · chọn size & giỏ hàng']
      ],
      en: [
        ['Format', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui (includes dist/)'],
        ['Version', '1.0.0'],
        ['Package', '170.0 KB ZIP'],
        ['Interaction', '3D spring-physics clothing rail · 3-angle cutout rotation · bag & sizing']
      ],
      zh: [
        ['格式', 'React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui（含 dist/）'],
        ['版本', '1.0.0'],
        ['下载包', '170.0 KB ZIP'],
        ['交互', '3D 弹簧物理衣架 · 三视角旋转检视 · 尺码与购物袋']
      ]
    }
  },

  t232: {
    slug: 'cyberpunk-reveal',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Cyberpunk Reveal",
        desc: "Giao diện web Cyberpunk Reveal với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Cyberpunk Reveal",
        desc: "Bespoke Cyberpunk Reveal web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Cyberpunk Reveal",
        desc: "单文件自包含 Cyberpunk Reveal 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t231: {
    slug: 'ai-workflow-hero',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "AI Workflow Hero",
        desc: "Giao diện web AI Workflow Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "AI Workflow Hero",
        desc: "Bespoke AI Workflow Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "AI Workflow Hero",
        desc: "单文件自包含 AI Workflow Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t230: {
    slug: 'f1-racing-hub',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "F1 Racing Hub",
        desc: "Giao diện web F1 Racing Hub với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Statistics App", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "F1 Racing Hub",
        desc: "Bespoke F1 Racing Hub web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Statistics App", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "F1 Racing Hub",
        desc: "单文件自包含 F1 Racing Hub 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t229: {
    slug: 'ai-workflow-agents',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "AI Workflow Agents",
        desc: "Giao diện web AI Workflow Agents với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "AI Workflow Agents",
        desc: "Bespoke AI Workflow Agents web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "AI Workflow Agents",
        desc: "单文件自包含 AI Workflow Agents 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t228: {
    slug: 'celestial-renewal',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Celestial Renewal",
        desc: "Giao diện web Celestial Renewal với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Wellness", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Celestial Renewal",
        desc: "Bespoke Celestial Renewal web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Wellness", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Celestial Renewal",
        desc: "单文件自包含 Celestial Renewal 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t227: {
    slug: 'travel-journal',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Travel Journal",
        desc: "Giao diện web Travel Journal với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Travel Journal",
        desc: "Bespoke Travel Journal web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Travel Journal",
        desc: "单文件自包含 Travel Journal 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t226: {
    slug: 'websi-atelier',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Ridez Carbon Bike Atelier",
        desc: "Ridez Carbon Bike Atelier (carbon-orange-mtb-flagship-store) — Obsidian & racing-orange mountain bike flagship store featuring Norco Vanquish Comp Carbon ($1,195.00) 3D studio cutout, Singletrack/Trail/Road category triptych, 3-pillar workshop facilities, and 01–04 tune-up service bay.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Ridez Carbon Bike Atelier",
        desc: "Ridez Carbon Bike Atelier (carbon-orange-mtb-flagship-store) — Obsidian & racing-orange mountain bike flagship store featuring Norco Vanquish Comp Carbon ($1,195.00) 3D studio cutout, Singletrack/Trail/Road category triptych, 3-pillar workshop facilities, and 01–04 tune-up service bay.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Ridez Carbon Bike Atelier",
        desc: "Ridez Carbon Bike Atelier (carbon-orange-mtb-flagship-store) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t225: {
    slug: 'nugraha-jati',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "StorySeeker Audio & Book Hub",
        desc: "StorySeeker Audio & Book Hub (neobrutalist-storyseeker-book-hub) — Warm cream, mustard-gold & burnt-orange neo-brutalist digital library and audiobook player by Nugraha Jati featuring 6 classic illustrated editions (Gatsby, Catcher, Fahrenheit 451), live preview reader, and sticky 2x audio scrubber.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "StorySeeker Audio & Book Hub",
        desc: "StorySeeker Audio & Book Hub (neobrutalist-storyseeker-book-hub) — Warm cream, mustard-gold & burnt-orange neo-brutalist digital library and audiobook player by Nugraha Jati featuring 6 classic illustrated editions (Gatsby, Catcher, Fahrenheit 451), live preview reader, and sticky 2x audio scrubber.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "StorySeeker Audio & Book Hub",
        desc: "StorySeeker Audio & Book Hub (neobrutalist-storyseeker-book-hub) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t224: {
    slug: 'professional-graphic',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Hawra Graphics Studio",
        desc: "Hawra Graphics Studio (amber-halo-brand-identity-folio) — Obsidian-espresso & warm terracotta rim-lit brand identity portfolio for freelance graphic designer Hawra featuring studio armchair portrait, Available for Projects status badge, and filterable visual identity case studies.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Hawra Graphics Studio",
        desc: "Hawra Graphics Studio (amber-halo-brand-identity-folio) — Obsidian-espresso & warm terracotta rim-lit brand identity portfolio for freelance graphic designer Hawra featuring studio armchair portrait, Available for Projects status badge, and filterable visual identity case studies.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Hawra Graphics Studio",
        desc: "Hawra Graphics Studio (amber-halo-brand-identity-folio) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t223: {
    slug: 'this-canvas',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "JM Jacket Masters",
        desc: "JM Jacket Masters (burnt-amber-3d-puffer-atelier) — Burnt-amber & espresso 3D winter outerwear showcase featuring glossy orange and matte obsidian quilted down puffer jacket cutouts, $149/$199 live pricing, 36/38/40 size selector, and instant colorway switcher.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "JM Jacket Masters",
        desc: "JM Jacket Masters (burnt-amber-3d-puffer-atelier) — Burnt-amber & espresso 3D winter outerwear showcase featuring glossy orange and matte obsidian quilted down puffer jacket cutouts, $149/$199 live pricing, 36/38/40 size selector, and instant colorway switcher.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "JM Jacket Masters",
        desc: "JM Jacket Masters (burnt-amber-3d-puffer-atelier) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t222: {
    slug: 'sleek-futuri',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Joann Luminescent Town",
        desc: "Joann Luminescent Town (luminescent-town-pink-ai-folio) — Charcoal-obsidian & neon-rose AI art showcase by Joann (@joooo.ann) featuring bubbly LUMINESCENT Town typography, 3D translucent pink glass tower out-of-bounds cutout, 5-swatch rose palette, and cyberpunk night kiosk gallery.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Joann Luminescent Town",
        desc: "Joann Luminescent Town (luminescent-town-pink-ai-folio) — Charcoal-obsidian & neon-rose AI art showcase by Joann (@joooo.ann) featuring bubbly LUMINESCENT Town typography, 3D translucent pink glass tower out-of-bounds cutout, 5-swatch rose palette, and cyberpunk night kiosk gallery.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Joann Luminescent Town",
        desc: "Joann Luminescent Town (luminescent-town-pink-ai-folio) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t221: {
    slug: 'looo-ai-magic',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Looo AI Magic Studio",
        desc: "Looo AI Magic Studio (aurora-mesh-ai-design-studio) — Iridescent cobalt-violet & rose-aura AI creative studio featuring 50+ theme prompt search, 3D holographic ribbon service cards (Web Design, App, Graphic), and curated 4-column poster trend gallery.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Looo AI Magic Studio",
        desc: "Looo AI Magic Studio (aurora-mesh-ai-design-studio) — Iridescent cobalt-violet & rose-aura AI creative studio featuring 50+ theme prompt search, 3D holographic ribbon service cards (Web Design, App, Graphic), and curated 4-column poster trend gallery.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Looo AI Magic Studio",
        desc: "Looo AI Magic Studio (aurora-mesh-ai-design-studio) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t220: {
    slug: 'metaverse-cyber-webinar',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Metaverse Cyber Webinar",
        desc: "Metaverse Cyber Webinar (porcelain-android-metaverse-webinar) — High-key porcelain & periwinkle-indigo 3D cybernetic android webinar landing page featuring gothic МЕТА VERSE typography, 09.06.2023 mechanical heart badge, 19:00 neumorphic clock dial, and 3-pillar bionic curriculum.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Metaverse Cyber Webinar",
        desc: "Metaverse Cyber Webinar (porcelain-android-metaverse-webinar) — High-key porcelain & periwinkle-indigo 3D cybernetic android webinar landing page featuring gothic МЕТА VERSE typography, 09.06.2023 mechanical heart badge, 19:00 neumorphic clock dial, and 3-pillar bionic curriculum.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Metaverse Cyber Webinar",
        desc: "Metaverse Cyber Webinar (porcelain-android-metaverse-webinar) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t219: {
    slug: 'razer-mamba-pro',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Razer Mamba Pro",
        desc: "Razer Mamba Pro (acid-venom-esports-hardware-store) — Matte-carbon & acid-green esports peripheral Flagship Store showcasing Razer Mamba Pro automated full-control gaming mouse, Kraken 7.1 surround headset spotlight, 4-column hardware lineup, and Razer Insider hub.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Razer Mamba Pro",
        desc: "Razer Mamba Pro (acid-venom-esports-hardware-store) — Matte-carbon & acid-green esports peripheral Flagship Store showcasing Razer Mamba Pro automated full-control gaming mouse, Kraken 7.1 surround headset spotlight, 4-column hardware lineup, and Razer Insider hub.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Razer Mamba Pro",
        desc: "Razer Mamba Pro (acid-venom-esports-hardware-store) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t218: {
    slug: 'rayhan-aditya',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Rayhan Aditya Portfolio",
        desc: "Rayhan Aditya Portfolio (crimson-monolith-creative-portfolio) — Editorial pitch-black & bold crimson personal portfolio for Web Designer & UI/UX Creator Rayhan Aditya featuring giant condensed PORTFOLIO typography, Veloce/Woodcraft/Urbanic showcases, and 5-step process matrix.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Rayhan Aditya Portfolio",
        desc: "Rayhan Aditya Portfolio (crimson-monolith-creative-portfolio) — Editorial pitch-black & bold crimson personal portfolio for Web Designer & UI/UX Creator Rayhan Aditya featuring giant condensed PORTFOLIO typography, Veloce/Woodcraft/Urbanic showcases, and 5-step process matrix.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Rayhan Aditya Portfolio",
        desc: "Rayhan Aditya Portfolio (crimson-monolith-creative-portfolio) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t217: {
    slug: 'helios-investments',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Helios Investments",
        desc: "Helios Investments (obsidian-mauve-ai-wealth-dashboard) — Obsidian & smoky mauve-rose AI investment portfolio dashboard featuring Nadia Rachel overview, helios.ai natural-language assistant, Watchlist (SPOT, AMZN, MSFT, NVDA), 2x2 unit holdings, and interactive spline performance curve.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Helios Investments",
        desc: "Helios Investments (obsidian-mauve-ai-wealth-dashboard) — Obsidian & smoky mauve-rose AI investment portfolio dashboard featuring Nadia Rachel overview, helios.ai natural-language assistant, Watchlist (SPOT, AMZN, MSFT, NVDA), 2x2 unit holdings, and interactive spline performance curve.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Helios Investments",
        desc: "Helios Investments (obsidian-mauve-ai-wealth-dashboard) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t216: {
    slug: 'place-saver',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Place Saver",
        desc: "Giao diện web Place Saver với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Place Saver",
        desc: "Bespoke Place Saver web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Place Saver",
        desc: "单文件自包含 Place Saver 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t215: {
    slug: 'portal',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Portal",
        desc: "Giao diện web Portal với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Portal",
        desc: "Bespoke Portal web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Portal",
        desc: "单文件自包含 Portal 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t214: {
    slug: 'network-hero',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Network Hero",
        desc: "Giao diện web Network Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Network Hero",
        desc: "Bespoke Network Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Network Hero",
        desc: "单文件自包含 Network Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t213: {
    slug: 'nexacore-results',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "NexaCore Results",
        desc: "Giao diện web NexaCore Results với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "NexaCore Results",
        desc: "Bespoke NexaCore Results web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "NexaCore Results",
        desc: "单文件自包含 NexaCore Results 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t212: {
    slug: 'organic-odyssey',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Organic Odyssey",
        desc: "Giao diện web Organic Odyssey với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Organic Odyssey",
        desc: "Bespoke Organic Odyssey web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Organic Odyssey",
        desc: "单文件自包含 Organic Odyssey 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t211: {
    slug: 'orbis-hello',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Orbis Hello",
        desc: "Giao diện web Orbis Hello với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["About", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Orbis Hello",
        desc: "Bespoke Orbis Hello web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["About", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Orbis Hello",
        desc: "单文件自包含 Orbis Hello 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t205: {
    slug: 'nike-hover',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Nike Hover",
        desc: "Giao diện web Nike Hover với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Nike Hover",
        desc: "Bespoke Nike Hover web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Nike Hover",
        desc: "单文件自包含 Nike Hover 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t204: {
    slug: 'wellness-companion',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Wellness Companion",
        desc: "Giao diện web Wellness Companion với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Wellness", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Wellness Companion",
        desc: "Bespoke Wellness Companion web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Wellness", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Wellness Companion",
        desc: "单文件自包含 Wellness Companion 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t203: {
    slug: 'wanderful-hero',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Wanderful Hero",
        desc: "Giao diện web Wanderful Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Wanderful Hero",
        desc: "Bespoke Wanderful Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Travel", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Wanderful Hero",
        desc: "单文件自包含 Wanderful Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t197: {
    slug: 'impact-ventures',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Impact Ventures",
        desc: "Giao diện web Impact Ventures với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Impact Ventures",
        desc: "Bespoke Impact Ventures web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Impact Ventures",
        desc: "单文件自包含 Impact Ventures 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t196: {
    slug: 'health-portal',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Health Portal",
        desc: "Giao diện web Health Portal với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Health Portal",
        desc: "Bespoke Health Portal web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Health Portal",
        desc: "单文件自包含 Health Portal 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t195: {
    slug: 'contact-cybernetic',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Contact Cybernetic",
        desc: "Giao diện web Contact Cybernetic với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Contact Cybernetic",
        desc: "Bespoke Contact Cybernetic web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Contact Cybernetic",
        desc: "单文件自包含 Contact Cybernetic 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t189: {
    slug: 'film-studio',
    cat: 'entertainment',
    group: 'agent',
    version: '2.5.0',
    specs: {
      vi: [
        ['Định dạng', 'Bộ cài đặt PC Windows (.exe độc lập) + MCP Server (STDIO & HTTP/SSE :3100)'],
        ['Nền tảng', 'Windows 10 / 11 64-bit (Film_Studio_Pro_Setup_v2.5.0.exe — Không cần cài Python)'],
        ['Tự động hóa', '11 Phân hệ (Kịch bản, Đồng nhất nhân vật REF_CHAR, TTS đa luồng, Google Flow/Veo3, FFmpeg)'],
        ['Bản quyền', 'Khóa theo Mã Máy (FS-XXXX-XXXX-XXXX-XXXX) đồng bộ thời hạn gói trực tiếp trên Web']
      ],
      en: [
        ['Format', 'Standalone Windows PC Installer (.exe) + Model Context Protocol Server (STDIO & HTTP/SSE :3100)'],
        ['Platform', 'Windows 10 / 11 64-bit (Film_Studio_Pro_Setup_v2.5.0.exe — No Python required)'],
        ['Automation', '11 Modules (Storyboard, REF_CHAR Consistency, Multi-Engine TTS, Google Flow/Veo3, FFmpeg)'],
        ['Licensing', 'Hardware Machine ID (FS-XXXX-XXXX-XXXX-XXXX) synced with Web subscription duration']
      ],
      zh: [
        ['格式', 'Windows PC 独立安装包 (.exe) + MCP 协议服务器 (STDIO & HTTP/SSE :3100)'],
        ['平台', 'Windows 10 / 11 64-bit（Film_Studio_Pro_Setup_v2.5.0.exe — 无需安装 Python）'],
        ['自动化', '11 大模块（分镜剧本、REF_CHAR 角色一致性、多引擎配音、Google Flow/Veo3、FFmpeg 合成）'],
        ['授权机制', '硬件机器码 (FS-XXXX-XXXX-XXXX-XXXX) 绑定并与网站订阅时长实时同步']
      ]
    },
    copy: {
      vi: {
        name: 'Film Studio Pro — Xưởng Phim AI & MCP Server',
        desc: 'Phần mềm sản xuất phim & video AI tự động hóa toàn diện (11 phân hệ: Kịch bản phân cảnh, Tạo ảnh đồng nhất nhân vật REF_CHAR, Chuyển ảnh/văn bản thành video qua Google Flow & Veo 3, Phòng thu giọng đọc TTS đa luồng, Cắt ghép xuất phim MP4). Tích hợp sẵn MCP Server (10 công cụ chuẩn JSON-RPC 2.0 qua STDIO & HTTP/SSE :3100) giúp kết nối 1-Click với Claude Desktop, Cursor, Windsurf, Antigravity để điều khiển tự động bằng ngôn ngữ tự nhiên, kèm hệ thống kích hoạt bản quyền theo Mã Máy đồng bộ trực tiếp trên Web.',
        tags: ['AI Video Studio', 'MCP Server :3100', 'Hardware License']
      },
      en: {
        name: 'Film Studio Pro — AI Video Suite & MCP Server',
        desc: 'All-in-one autonomous AI film and video production desktop suite featuring 11 specialized modules: Storyboard & Prompt Engineering, REF_CHAR Character Consistency, Image/Text-to-Video via Google Flow & Veo 3, Multi-Thread Neural TTS Studio, and FFmpeg Auto-Assembly. Built-in Model Context Protocol (MCP) Server exposing 10 tools over STDIO and HTTP/SSE (:3100) with 1-click setup for Claude Desktop, Cursor, Windsurf, and Antigravity, secured by Hardware Machine ID licensing synced with your Forge Zone plan.',
        tags: ['AI Video Studio', 'MCP Server :3100', 'Hardware License']
      },
      zh: {
        name: 'Film Studio Pro — AI 影视工作站与 MCP 服务器',
        desc: '全流程自动化 AI 影视与视频制作桌面套件，内置 11 大专业模块：分镜剧本与提示词工程、REF_CHAR 跨镜头角色一致性锁脸、Google Flow 与 Veo 3 图生/文生视频、多线程神经网络配音室及 FFmpeg 自动剪辑合成。内置 MCP 协议服务器（STDIO 与 HTTP/SSE :3100 暴露 10 个工具），支持一键接入 Claude Desktop、Cursor、Windsurf 与 Antigravity，并配备与网站套餐时长同步的硬件机器码授权系统。',
        tags: ['AI 影视工作站', 'MCP 服务器 :3100', '机器码授权']
      }
    }
  },
  t183: {
    slug: 'retro-futurist',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Retro-Futurist",
        desc: "Giao diện web Retro-Futurist với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Retro-Futurist",
        desc: "Bespoke Retro-Futurist web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Retro-Futurist",
        desc: "单文件自包含 Retro-Futurist 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t182: {
    slug: 'prosthetics-hero',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Prosthetics Hero",
        desc: "Giao diện web Prosthetics Hero với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Prosthetics Hero",
        desc: "Bespoke Prosthetics Hero web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Prosthetics Hero",
        desc: "单文件自包含 Prosthetics Hero 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t181: {
    slug: 'wellbeing-os',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Wellbeing OS",
        desc: "Giao diện web Wellbeing OS với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Wellbeing OS",
        desc: "Bespoke Wellbeing OS web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Wellbeing OS",
        desc: "单文件自包含 Wellbeing OS 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t175: {
    slug: 'subscription-agency',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Subscription Agency",
        desc: "Giao diện web Subscription Agency với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Subscription Agency",
        desc: "Bespoke Subscription Agency web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Subscription Agency",
        desc: "单文件自包含 Subscription Agency 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t173: {
    slug: 'duolingo-styleguide',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Duolingo Styleguide",
        desc: "Giao diện web Duolingo Styleguide với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Duolingo Styleguide",
        desc: "Bespoke Duolingo Styleguide web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Duolingo Styleguide",
        desc: "单文件自包含 Duolingo Styleguide 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t167: {
    slug: 'email-marketing',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Email Marketing",
        desc: "Giao diện web Email Marketing với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Email Marketing", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Email Marketing",
        desc: "Bespoke Email Marketing web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Email Marketing", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Email Marketing",
        desc: "单文件自包含 Email Marketing 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t166: {
    slug: 'dot',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Dot",
        desc: "Giao diện web Dot với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Dot",
        desc: "Bespoke Dot web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Dot",
        desc: "单文件自包含 Dot 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t165: {
    slug: 'digitwist-ai-builder',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Digitwist AI Builder",
        desc: "Giao diện web Digitwist AI Builder với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Digitwist AI Builder",
        desc: "Bespoke Digitwist AI Builder web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Digitwist AI Builder",
        desc: "单文件自包含 Digitwist AI Builder 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t164: {
    slug: 'swatch-luxury-chronograph',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "S'Watch Luxury Chronograph",
        desc: "S'Watch Luxury Chronograph (dual-circle-chronograph) — Dark slate and warm cognac-terracotta dual-circle geometry framing a 3D stitched leather smartwatch cutout (12:38 OLED dial), interactive 01–04 strikethrough slide rail, and vertical WATCH stencil.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "S'Watch Luxury Chronograph",
        desc: "S'Watch Luxury Chronograph (dual-circle-chronograph) — Dark slate and warm cognac-terracotta dual-circle geometry framing a 3D stitched leather smartwatch cutout (12:38 OLED dial), interactive 01–04 strikethrough slide rail, and vertical WATCH stencil.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "S'Watch Luxury Chronograph",
        desc: "S'Watch Luxury Chronograph (dual-circle-chronograph) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t163: {
    slug: 'steary-spatial-cinema',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Steary Spatial Cinema",
        desc: "Steary Spatial Cinema (visionos-spatial-streaming) — Apple VisionOS spatial glassmorphic streaming app with floating steary.com address bar, vertical glass dock, New Trailer sidebar, 3D multiverse portal hero banner, and interactive 4-card movie row.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Steary Spatial Cinema",
        desc: "Steary Spatial Cinema (visionos-spatial-streaming) — Apple VisionOS spatial glassmorphic streaming app with floating steary.com address bar, vertical glass dock, New Trailer sidebar, 3D multiverse portal hero banner, and interactive 4-card movie row.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Steary Spatial Cinema",
        desc: "Steary Spatial Cinema (visionos-spatial-streaming) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t162: {
    slug: 'flash-rocky-mountain',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Flash Rocky Mountain",
        desc: "Flash Rocky Mountain (alpine-glacier-expedition) — Moody alpine & turquoise glacial lake adventure portal with TIME TO TRAVEL cyan headline, 01–05 vertical slide rail, 3D Rocky Mountain diorama cutout, Popular Tours 4-card gallery, and staggered video grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Flash Rocky Mountain",
        desc: "Flash Rocky Mountain (alpine-glacier-expedition) — Moody alpine & turquoise glacial lake adventure portal with TIME TO TRAVEL cyan headline, 01–05 vertical slide rail, 3D Rocky Mountain diorama cutout, Popular Tours 4-card gallery, and staggered video grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Flash Rocky Mountain",
        desc: "Flash Rocky Mountain (alpine-glacier-expedition) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t160: {
    slug: 'industrix-engineering',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Industrix Engineering",
        desc: "Industrix Engineering (copper-ribbed-industrial) — Industrial automation & heavy engineering showcase with ribbed bronze-copper metallic columns, 3D brushed-copper arrow monument & turbine gear cutout, 4-stat telemetry, and 6-step commissioning grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Industrix Engineering",
        desc: "Industrix Engineering (copper-ribbed-industrial) — Industrial automation & heavy engineering showcase with ribbed bronze-copper metallic columns, 3D brushed-copper arrow monument & turbine gear cutout, 4-stat telemetry, and 6-step commissioning grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Industrix Engineering",
        desc: "Industrix Engineering (copper-ribbed-industrial) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t154: {
    slug: 'neuralyn',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Neuralyn",
        desc: "Giao diện web Neuralyn với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Neuralyn",
        desc: "Bespoke Neuralyn web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Neuralyn",
        desc: "单文件自包含 Neuralyn 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t153: {
    slug: 'saas-software',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "SAAS Software",
        desc: "Giao diện web SAAS Software với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "SAAS Software",
        desc: "Bespoke SAAS Software web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "SAAS Software",
        desc: "单文件自包含 SAAS Software 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t152: {
    slug: 'datacore-booking',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Datacore Booking",
        desc: "Giao diện web Datacore Booking với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Datacore Booking",
        desc: "Bespoke Datacore Booking web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["SaaS", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Datacore Booking",
        desc: "单文件自包含 Datacore Booking 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t150: {
    slug: 'fischer-motorsport',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Fischer KFZ-Meisterbetrieb",
        desc: "Fischer KFZ-Meisterbetrieb (diagonal-zigzag-atelier) — Carbon-black automotive master workshop with dramatic diagonal white & dark zig-zag geometric bands, 3D bronze executive coupe cutout, and 6-point TÜV inspection matrix.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Fischer KFZ-Meisterbetrieb",
        desc: "Fischer KFZ-Meisterbetrieb (diagonal-zigzag-atelier) — Carbon-black automotive master workshop with dramatic diagonal white & dark zig-zag geometric bands, 3D bronze executive coupe cutout, and 6-point TÜV inspection matrix.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Fischer KFZ-Meisterbetrieb",
        desc: "Fischer KFZ-Meisterbetrieb (diagonal-zigzag-atelier) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t148: {
    slug: 'apex-squad-light',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Apex Legends Squad Hub",
        desc: "Apex Legends Squad Hub (tactical-triangle-arena) — Light tactical bone-stone arena with glowing crimson-orange triangular emblem, 3D squad duo cutout, parallelogram navigation tabs, and squad loadout selector.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Apex Legends Squad Hub",
        desc: "Apex Legends Squad Hub (tactical-triangle-arena) — Light tactical bone-stone arena with glowing crimson-orange triangular emblem, 3D squad duo cutout, parallelogram navigation tabs, and squad loadout selector.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Apex Legends Squad Hub",
        desc: "Apex Legends Squad Hub (tactical-triangle-arena) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t147: {
    slug: 'tripg-ocean',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "TripG Ocean Discovery",
        desc: "TripG Ocean Discovery (ocean-wave-curve) — Clean white and turquoise ocean wave curve hero with 3D hydrofoil yacht cutout, straddling circular GO button, and interactive Paris–London–Dubaï–Phuket timeline.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "TripG Ocean Discovery",
        desc: "TripG Ocean Discovery (ocean-wave-curve) — Clean white and turquoise ocean wave curve hero with 3D hydrofoil yacht cutout, straddling circular GO button, and interactive Paris–London–Dubaï–Phuket timeline.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "TripG Ocean Discovery",
        desc: "TripG Ocean Discovery (ocean-wave-curve) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t146: {
    slug: 'stellar-ai',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Stellar AI",
        desc: "Giao diện web Stellar AI với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Stellar AI",
        desc: "Bespoke Stellar AI web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Stellar AI",
        desc: "单文件自包含 Stellar AI 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t145: {
    slug: 'taskly',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Taskly",
        desc: "Giao diện web Taskly với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Taskly",
        desc: "Bespoke Taskly web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Taskly",
        desc: "单文件自包含 Taskly 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t144: {
    slug: 'usd-halo',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "USD Halo",
        desc: "Giao diện web USD Halo với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "USD Halo",
        desc: "Bespoke USD Halo web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "USD Halo",
        desc: "单文件自包含 USD Halo 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t143: {
    slug: 'transform-data',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Transform Data",
        desc: "Giao diện web Transform Data với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Transform Data",
        desc: "Bespoke Transform Data web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Transform Data",
        desc: "单文件自包含 Transform Data 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t140: {
    slug: 'luminex',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Luminex",
        desc: "Giao diện web Luminex với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Luminex",
        desc: "Bespoke Luminex web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Luminex",
        desc: "单文件自包含 Luminex 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t138: {
    slug: 'power-ai',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Power AI",
        desc: "Giao diện web Power AI với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Power AI",
        desc: "Bespoke Power AI web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Power AI",
        desc: "单文件自包含 Power AI 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t137: {
    slug: 'alex-carter-ui',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Alex Carter UI/UX",
        desc: "Alex Carter UI/UX (neon-cyan-glass-dev) — Deep teal-obsidian and neon-cyan glassmorphic developer portfolio with zero-gravity 3D tesseract cube, hexagonal skill matrix, and interactive 01–05 process timeline.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Alex Carter UI/UX",
        desc: "Alex Carter UI/UX (neon-cyan-glass-dev) — Deep teal-obsidian and neon-cyan glassmorphic developer portfolio with zero-gravity 3D tesseract cube, hexagonal skill matrix, and interactive 01–05 process timeline.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Alex Carter UI/UX",
        desc: "Alex Carter UI/UX (neon-cyan-glass-dev) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t136: {
    slug: 'nova-glass',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Nova Glass Studio",
        desc: "Nova Glass Studio (iridescent-crystal-portfolio) — High-key pearl-ice glassmorphism UI/UX portfolio with 3D crystal visor bust cutout, animated skill progress bars, 3x3 tech stack matrix, and liquid refraction.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Nova Glass Studio",
        desc: "Nova Glass Studio (iridescent-crystal-portfolio) — High-key pearl-ice glassmorphism UI/UX portfolio with 3D crystal visor bust cutout, animated skill progress bars, 3x3 tech stack matrix, and liquid refraction.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Nova Glass Studio",
        desc: "Nova Glass Studio (iridescent-crystal-portfolio) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t135: {
    slug: 'apex-upheaval',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Apex Upheaval Hub",
        desc: "Apex Upheaval Hub (tactical-legend-roster) — Futuristic battle-royale landing page with diagonal crimson slash hero, 6-platform bar, 4-column squad directives, and interactive skewed parallelogram Legend roster.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Apex Upheaval Hub",
        desc: "Apex Upheaval Hub (tactical-legend-roster) — Futuristic battle-royale landing page with diagonal crimson slash hero, 6-platform bar, 4-column squad directives, and interactive skewed parallelogram Legend roster.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Apex Upheaval Hub",
        desc: "Apex Upheaval Hub (tactical-legend-roster) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t134: {
    slug: 'bame-esports',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Bame eSports Arena",
        desc: "Bame eSports Arena (esports-polygon-arena) — Shaping the Future of eSports — neon-green polygon HUD, 3D Cyber-Wukong champion cutout, kinetic diagonal marquee, and inverted-corner tournament arena.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Bame eSports Arena",
        desc: "Bame eSports Arena (esports-polygon-arena) — Shaping the Future of eSports — neon-green polygon HUD, 3D Cyber-Wukong champion cutout, kinetic diagonal marquee, and inverted-corner tournament arena.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Bame eSports Arena",
        desc: "Bame eSports Arena (esports-polygon-arena) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t133: {
    slug: 'digital-kensei',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Nexon Digital Kensei",
        desc: "Nexon Digital Kensei (cyber-samurai-nft) — Cyber-Samurai NFT showcase with crimson sun 3D warrior pop-out, overlapping rounded editorial card with inline pill imagery, and dark 4-card Bento legacy grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Nexon Digital Kensei",
        desc: "Nexon Digital Kensei (cyber-samurai-nft) — Cyber-Samurai NFT showcase with crimson sun 3D warrior pop-out, overlapping rounded editorial card with inline pill imagery, and dark 4-card Bento legacy grid.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Nexon Digital Kensei",
        desc: "Nexon Digital Kensei (cyber-samurai-nft) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t131: {
    slug: 'mindloop-landing',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Mindloop Landing",
        desc: "Giao diện web Mindloop Landing với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Mindloop Landing",
        desc: "Bespoke Mindloop Landing web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Mindloop Landing",
        desc: "单文件自包含 Mindloop Landing 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t130: {
    slug: 'max-reed-portfolio',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Max Reed Portfolio",
        desc: "Giao diện web Max Reed Portfolio với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Max Reed Portfolio",
        desc: "Bespoke Max Reed Portfolio web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Features", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Max Reed Portfolio",
        desc: "单文件自包含 Max Reed Portfolio 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t129: {
    slug: 'portfolio-cosmic',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Portfolio Cosmic",
        desc: "Giao diện web Portfolio Cosmic với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Portfolio Cosmic",
        desc: "Bespoke Portfolio Cosmic web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Portfolio", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Portfolio Cosmic",
        desc: "单文件自包含 Portfolio Cosmic 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t128: {
    slug: 'orbis-nft',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Orbis NFT",
        desc: "Giao diện web Orbis NFT với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Orbis NFT",
        desc: "Bespoke Orbis NFT web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Orbis NFT",
        desc: "单文件自包含 Orbis NFT 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t127: {
    slug: 'innovation',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Innovation",
        desc: "Giao diện web Innovation với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Innovation",
        desc: "Bespoke Innovation web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Innovation",
        desc: "单文件自包含 Innovation 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t126: {
    slug: 'micai-aristide',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "MiCai Crypto Wealth",
        desc: "MiCai Crypto Wealth (crypto-wealth-hud) — MiCai is the world’s first private wealth management platform powered by AI and built on institutional quantum-resistant blockchain.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "MiCai Crypto Wealth",
        desc: "MiCai Crypto Wealth (crypto-wealth-hud) — MiCai is the world’s first private wealth management platform powered by AI and built on institutional quantum-resistant blockchain.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "MiCai Crypto Wealth",
        desc: "MiCai Crypto Wealth (crypto-wealth-hud) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t124: {
    slug: 'fishfinger-creative',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Fishfinger Creative",
        desc: "Fishfinger Creative (kraken-odyssey) — Award-winning interactive storytelling studio crafting 3D character worlds, WebGL ocean shaders, and cinematic brand campaigns.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      en: {
        name: "Fishfinger Creative",
        desc: "Fishfinger Creative (kraken-odyssey) — Award-winning interactive storytelling studio crafting 3D character worlds, WebGL ocean shaders, and cinematic brand campaigns.",
        tags: ['3D Pop-out Hero', 'Glassmorphism UI', 'Scroll Scrub & Reveal']
      },
      zh: {
        name: "Fishfinger Creative",
        desc: "Fishfinger Creative (kraken-odyssey) — 3D 破界悬浮视觉与粘性滚动交互界面。",
        tags: ['3D 破界视觉', '毛玻璃卡片', '滚动视差与流体']
      }
    }
  },
  t121: {
    slug: 'asme',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Asme",
        desc: "Giao diện web Asme với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Asme",
        desc: "Bespoke Asme web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Hero Section", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Asme",
        desc: "单文件自包含 Asme 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t120: {
    slug: 'modern-agency',
    cat: 'portfolio',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Modern Agency",
        desc: "Giao diện web Modern Agency với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "Modern Agency",
        desc: "Bespoke Modern Agency web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Agency", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "Modern Agency",
        desc: "单文件自包含 Modern Agency 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t119: {
    slug: 'skyelite-private-jets',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "SkyElite Private Jets",
        desc: "Giao diện web SkyElite Private Jets với đầy đủ 3 nhóm hiệu ứng chuyển động (Scroll Parallax/Scrub, Split-Text & Seamless Modal, Ambient Particle Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      en: {
        name: "SkyElite Private Jets",
        desc: "Bespoke SkyElite Private Jets web experience featuring 3 interactive motion groups (Scroll Scrubbing, Split-Text & Seamless Modal, and Ambient Smoke).",
        tags: ["Landing Page", '3D Pop-Out & Motion', 'Hallmark UI']
      },
      zh: {
        name: "SkyElite Private Jets",
        desc: "单文件自包含 SkyElite Private Jets 网页模板，配备 3D 悬浮视觉与三组动态交互。",
        tags: ['交互组件', '3D 破界视觉', '动态视差']
      }
    }
  },

  t113: {
    slug: 'vex-ventures',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "VEX Ventures",
        desc: "Giao diện web VEX Ventures tự chứa trong một file HTML duy nhất với kiến trúc Hero Section, hiệu ứng tương tác thời gian thực và hộp thoại thông số.",
        tags: ["Hero Section", 'Responsive HTML5', 'Motion UI']
      },
      en: {
        name: "VEX Ventures",
        desc: "Single-file self-contained VEX Ventures web experience featuring Hero Section architecture, real-time interactive state, and an accessible modal dialog.",
        tags: ["Hero Section", 'Responsive HTML5', 'Motion UI']
      },
      zh: {
        name: "VEX Ventures",
        desc: "单文件自包含 VEX Ventures 网页模板，配备实时交互组件与详情弹窗。",
        tags: ['交互组件', '响应式设计', '动态视觉']
      }
    }
  },

  t112: {
    slug: 'interactive-discovery',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Interactive Discovery",
        desc: "Giao diện web Interactive Discovery tự chứa trong một file HTML duy nhất với kiến trúc Hero, hiệu ứng tương tác thời gian thực và hộp thoại thông số.",
        tags: ["Hero", 'Responsive HTML5', 'Motion UI']
      },
      en: {
        name: "Interactive Discovery",
        desc: "Single-file self-contained Interactive Discovery web experience featuring Hero architecture, real-time interactive state, and an accessible modal dialog.",
        tags: ["Hero", 'Responsive HTML5', 'Motion UI']
      },
      zh: {
        name: "Interactive Discovery",
        desc: "单文件自包含 Interactive Discovery 网页模板，配备实时交互组件与详情弹窗。",
        tags: ['交互组件', '响应式设计', '动态视觉']
      }
    }
  },

  t111: {
    slug: 'prisma-creative-studio',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Prisma Creative Studio",
        desc: "Giao diện web Prisma Creative Studio tự chứa trong một file HTML duy nhất với kiến trúc Landing Page, hiệu ứng tương tác thời gian thực và hộp thoại thông số.",
        tags: ["Landing Page", 'Responsive HTML5', 'Motion UI']
      },
      en: {
        name: "Prisma Creative Studio",
        desc: "Single-file self-contained Prisma Creative Studio web experience featuring Landing Page architecture, real-time interactive state, and an accessible modal dialog.",
        tags: ["Landing Page", 'Responsive HTML5', 'Motion UI']
      },
      zh: {
        name: "Prisma Creative Studio",
        desc: "单文件自包含 Prisma Creative Studio 网页模板，配备实时交互组件与详情弹窗。",
        tags: ['交互组件', '响应式设计', '动态视觉']
      }
    }
  },

  t110: {
    slug: 'price-calculator',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Price Calculator",
        desc: "Công cụ tính chi phí dự án tương tác 2 cột (Project Estimation Calculator) với thanh trượt số trang 1–30, tuỳ chọn dịch vụ/tiến độ và 3 thẻ so sánh giá thời gian thực.",
        tags: ['Pricing Calculator', 'Interactive Slider', 'SaaS Estimator']
      },
      en: {
        name: "Price Calculator",
        desc: "Interactive 2-column project estimation calculator featuring a 1–30 page range slider, service and timeline toggles, and real-time Agency vs. Freelancer vs. Studio cost cards.",
        tags: ['Pricing Calculator', 'Interactive Slider', 'SaaS Estimator']
      },
      zh: {
        name: "Price Calculator",
        desc: "双栏交互式项目预算计算器，配备 1–30 页滑块、服务与周期切换及实时价格对比卡片。",
        tags: ['价格计算器', '交互滑块', 'SaaS 报价']
      }
    }
  },

  t109: {
    slug: 'kresna-footer',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Kresna Footer",
        desc: "Chân trang SaaS Kresna hai thẻ đối xứng với thẻ video nền bên trái, khối lập phương 3D 'Feeling lucky?', chữ viết tay Caveat, ô đăng ký email và watermark SVG tràn viền.",
        tags: ['SaaS Footer', '3D Lucky Cube', 'SVG Watermark']
      },
      en: {
        name: "Kresna Footer",
        desc: "Dual-card Kresna AI sales-automation footer featuring a looping video brand card, floating 3D rotated lucky cube, Caveat handwritten accents, and fluid getBBox() SVG watermark.",
        tags: ['SaaS Footer', '3D Lucky Cube', 'SVG Watermark']
      },
      zh: {
        name: "Kresna Footer",
        desc: "Kresna AI 销售自动化双卡片页脚组件，配备循环视频品牌卡、3D 旋转幸运方块、手写字体点缀与自适应 SVG 水印。",
        tags: ['SaaS 页脚', '3D 幸运方块', '自适应水印']
      }
    }
  },

  t108: {
    slug: 'glow-features',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Glow Features",
        desc: "Bộ 3 thẻ tính năng nền tối (#0A0A0B) với viền chuyển sắc 8px (background-clip border-box), quầng sáng mờ 45px, bộ chuyển đổi bảng màu và thanh tinh chỉnh độ nhoè trực tiếp.",
        tags: ['Gradient Border', 'Ambient Glow', 'Features Grid']
      },
      en: {
        name: "Glow Features",
        desc: "Dark-themed 3-card feature showcase (#0A0A0B) using 8px background-clip border-box gradients, 45px blurred ambient halos, live palette presets, and a CSS border inspector.",
        tags: ['Gradient Border', 'Ambient Glow', 'Features Grid']
      },
      zh: {
        name: "Glow Features",
        desc: "深色霓虹光晕三卡特性展示组件，采用 8px 渐变裁剪边框、45px 模糊光晕与实时配色调节器。",
        tags: ['渐变边框', '氛围光晕', '特性网格']
      }
    }
  },


  t102: {
    slug: 'vize-footer',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Vize Footer",
        desc: "Giao diện web Vize Footer tự chứa trong một file HTML duy nhất với nền video lặp mượt, bề mặt kính mờ, bảng điều khiển tương tác và hộp thoại thông số.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      en: {
        name: "Vize Footer",
        desc: "Single-file self-contained Vize Footer landing experience featuring looping background video, glassmorphic UI, interactive telemetry, and an accessible modal dialog.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      zh: {
        name: "Vize Footer",
        desc: "单文件自包含 Vize Footer 着陆页模板，配备自动循环背景视频、毛玻璃交互组件与详情弹窗。",
        tags: ['动态视频', '毛玻璃', '交互首屏']
      }
    }
  },

  t101: {
    slug: 'haul',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "HAUL!",
        desc: "Giao diện web HAUL! tự chứa trong một file HTML duy nhất với nền video lặp mượt, bề mặt kính mờ, bảng điều khiển tương tác và hộp thoại thông số.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      en: {
        name: "HAUL!",
        desc: "Single-file self-contained HAUL! landing experience featuring looping background video, glassmorphic UI, interactive telemetry, and an accessible modal dialog.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      zh: {
        name: "HAUL!",
        desc: "单文件自包含 HAUL! 着陆页模板，配备自动循环背景视频、毛玻璃交互组件与详情弹窗。",
        tags: ['动态视频', '毛玻璃', '交互首屏']
      }
    }
  },

  t100: {
    slug: 'lumina',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: "Lumina",
        desc: "Giao diện web Lumina tự chứa trong một file HTML duy nhất với nền video lặp mượt, bề mặt kính mờ, bảng điều khiển tương tác và hộp thoại thông số.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      en: {
        name: "Lumina",
        desc: "Single-file self-contained Lumina landing experience featuring looping background video, glassmorphic UI, interactive telemetry, and an accessible modal dialog.",
        tags: ['Motion Video', 'Liquid Glass', 'Interactive Hero']
      },
      zh: {
        name: "Lumina",
        desc: "单文件自包含 Lumina 着陆页模板，配备自动循环背景视频、毛玻璃交互组件与详情弹窗。",
        tags: ['动态视频', '毛玻璃', '交互首屏']
      }
    }
  },

  t99: {
    slug: 'rivr',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'RIVR',
        desc: 'Hero dashboard DeFi Fluid Staking tự chứa trong một file HTML duy nhất với khung video 3rem nền sóng lỏng 3D, góc cắt lõm phải dưới kèm hai mặt nạ SVG 56×56, thẻ 5.2K Active Yielders kính mờ, bộ chuyển chiến lược Smart Vault trực tiếp (stRIVR, NFT Floor, Delta-Neutral) và hộp thoại đặt lịch demo tổ chức.',
        tags: [
          'DeFi Staking',
          'Smart Vaults',
          'Glassmorphism'
        ]
      },
      en: {
        name: 'RIVR',
        desc: 'A single-file glassmorphic DeFi Fluid Staking dashboard hero featuring a 3rem rounded 3D fluid video stage, a bottom-right faux-cutout corner with dual 56×56 concave SVG masks, a frosted 5.2K Active Yielders card, an interactive Smart Vault strategy switcher (stRIVR, NFT Floor, Delta-Neutral), and an institutional demo modal.',
        tags: [
          'DeFi Staking',
          'Smart Vaults',
          'Glassmorphism'
        ]
      },
      zh: {
        name: 'RIVR 流动质押',
        desc: '单文件自包含 DeFi 流动质押与智能金库首屏仪表盘，配备 3rem 圆角 3D 流体视频舞台、带双 56×56 内凹 SVG 遮罩的右下角挖空文档角标、5.2K 活跃收益者毛玻璃卡片、实时智能金库策略切换器及机构演示预约弹窗。',
        tags: [
          'DeFi 质押',
          '智能金库',
          '毛玻璃美学'
        ]
      }
    },
    specs: {
      vi: [
        ['Định dạng', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Gói tải', '4 files · Single-file self-contained (11 KB ZIP)'],
        ['Tương tác', 'Smart Vault Switcher · Faux-Cutout SVG Masks · Institutional Modal'],
        ['Phạm vi', 'Dashboard DeFi Fluid Staking · không cần bước build']
      ],
      en: [
        ['Format', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Package', '4 files · Single-file self-contained (11 KB ZIP)'],
        ['Interactions', 'Smart Vault Switcher · Faux-Cutout SVG Masks · Institutional Modal'],
        ['Scope', 'DeFi Fluid Staking hero · zero build step required']
      ],
      zh: [
        ['格式', 'Single-file HTML5 / CSS3 / 原生 JS'],
        ['交付包', '4 个文件 · 单文件自包含架构（11 KB ZIP）'],
        ['交互特性', '智能金库切换 · 双 56×56 内凹 SVG 遮罩 · 机构预约弹窗'],
        ['适用场景', 'DeFi 流动质押首屏 · 无需编译即开即用']
      ]
    }
  },
  t98: {
    slug: 'digital-epoch',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Digital Epoch',
        desc: 'Landing page nền tảng web phi tập trung tự chứa trong một file HTML duy nhất với khung Hero bo tròn 48px nền video 3D sáng, thanh điều hướng kính mờ nổi ở đáy, băng chuyền vô tận 8 thương hiệu đối tác chuyển màu gradient khi di chuột, trình khám phá kiến trúc 3 tầng (Core Protocol, Builder SDK, Enterprise Mesh) và hộp thoại đối tác.',
        tags: [
          'Decentralized Web',
          'Infinite Marquee',
          'Enterprise SDK'
        ]
      },
      en: {
        name: 'Digital Epoch',
        desc: 'A single-file decentralized web foundation landing page featuring a 48px rounded video hero container, a floating frosted bottom navbar, a seamless 8-brand CSS marquee with hover gradient cards, a 3-layer modular architecture & SDK inspector, and an enterprise inquiry dialog.',
        tags: [
          'Decentralized Web',
          'Infinite Marquee',
          'Enterprise SDK'
        ]
      },
      zh: {
        name: 'Digital Epoch 数字纪元',
        desc: '单文件自包含去中心化网络基金会着陆页，配备 48px 圆角 3D 视频首屏容器、底部悬浮毛玻璃胶囊导航栏、悬停呈现多彩渐变的 8 品牌无缝跑马灯、三层模块化架构与 SDK 检视器以及企业合作咨询弹窗。',
        tags: [
          '去中心化网络',
          '无缝跑马灯',
          '企业级 SDK'
        ]
      }
    },
    specs: {
      vi: [
        ['Định dạng', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Gói tải', '4 files · Single-file self-contained (13 KB ZIP)'],
        ['Tương tác', 'Seamless Gradient Marquee · 3-Layer SDK Inspector · Partner Modal'],
        ['Phạm vi', 'Landing page hệ sinh thái Web3 & doanh nghiệp · không cần bước build']
      ],
      en: [
        ['Format', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Package', '4 files · Single-file self-contained (13 KB ZIP)'],
        ['Interactions', 'Seamless Gradient Marquee · 3-Layer SDK Inspector · Partner Modal'],
        ['Scope', 'Decentralized web & enterprise showcase · zero build step required']
      ],
      zh: [
        ['格式', 'Single-file HTML5 / CSS3 / 原生 JS'],
        ['交付包', '4 个文件 · 单文件自包含架构（13 KB ZIP）'],
        ['交互特性', '无缝渐变跑马灯 · 三层架构与 SDK 检视器 · 合作伙伴弹窗'],
        ['适用场景', '去中心化生态与企业平台 · 无需编译即开即用']
      ]
    }
  },
  t97: {
    slug: 'aetheris-voyage',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Aetheris Voyage',
        desc: 'Mẫu giao diện không gian điện ảnh với hai phân đoạn toàn màn hình Hero & Capabilities nền video độ phân giải cao, giao diện kính mờ Liquid Glass, hiệu ứng xuất hiện BlurText mượt mà, thanh viền trạng thái âm thanh trực tiếp và hộp thoại điều phối chuyến bay quỹ đạo tương tác.',
        tags: [
          'Cinematic Space',
          'Liquid Glass',
          'Video Crossfade'
        ]
      },
      en: {
        name: 'Aetheris Voyage',
        desc: 'A cinematic space-travel landing page with looping background videos, custom requestAnimationFrame crossfades, a shared liquid-glass design system, word-by-word blur-in typography, interactive audio telemetry, and an orbital flight dispatch dialog.',
        tags: [
          'Cinematic Space',
          'Liquid Glass',
          'Video Crossfade'
        ]
      },
      zh: {
        name: 'Aetheris Voyage 太空探索',
        desc: '电影级太空探索着陆页，配备高清循环背景视频与 rAF 渐变转场、液态毛玻璃 Liquid Glass 设计系统、逐词高斯模糊淡入排版、实时太空遥测音频指示器以及交互式轨道飞船预约弹窗。',
        tags: [
          '电影级航天',
          '液态毛玻璃',
          '视频平滑转场'
        ]
      }
    },
    specs: {
      vi: [
        ['Định dạng', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Gói tải', '4 files · Single-file self-contained (8 KB ZIP)'],
        ['Tương tác', 'Fading Video · Liquid Glass · Telemetry Visualizer · Orbital Dialog'],
        ['Phạm vi', 'Landing page không gian điện ảnh · không cần bước build']
      ],
      en: [
        ['Format', 'Single-file HTML5 / CSS3 / Vanilla JS'],
        ['Package', '4 files · Single-file self-contained (8 KB ZIP)'],
        ['Interactions', 'Fading Video · Liquid Glass · Telemetry Visualizer · Orbital Dialog'],
        ['Scope', 'Cinematic space-travel showcase · zero build step required']
      ],
      zh: [
        ['格式', 'Single-file HTML5 / CSS3 / 原生 JS'],
        ['交付包', '4 个文件 · 单文件自包含架构（8 KB ZIP）'],
        ['交互特性', 'Fading Video · 液态毛玻璃 · 实时音频电台 · 预定弹窗'],
        ['适用场景', '电影级深空着陆页 · 无需编译即开即用']
      ]
    }
  },
  t96: {
    "slug": "atlas",
    "cat": "education",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Atlas Ocean Log",
        "desc": "Tạp chí thám hiểm đại dương & hải dương học chia hai tầng mặt nước \"01 / OCEAN LOG — Small Stories / Vast Oceans\" với 4 tranh minh họa WebP tự tạo (cá voi đỏ thẫm cõng thuyền buồm đỏ dưới trăng tròn và ngọn hải đăng, cá voi hoàng hôn và cá voi biển sâu), thanh tọa độ 25.2048° N 55.2708° E | ONLINE kèm sóng âm, thước đo độ sâu thẳng đứng 0 m → 10,000 m, đoạn văn Scroll Word sáng dần từng chữ theo cuộn (#journey), băng chuyền nhật ký chuyển hướng hai chiều skill-morge (#archive) và hồ sơ la bàn PEOPLE · PLACES · OCEANS · IDEAS viền sáng xoay neon-orbit-border (#stories).",
        "tags": [
          "Oceanographic Journal",
          "Scroll Word & Morge",
          "Original WebP Art"
        ]
      },
      "en": {
        "name": "Atlas Ocean Log",
        "desc": "An editorial split-waterline maritime expedition and oceanographic storytelling template (\"01 / OCEAN LOG — Small Stories / Vast Oceans\") featuring 4 original WebP illustrations (crimson whale & red-sailed boat beneath a full moon and coastal lighthouse, twilight finback, and abyssal pelagic whale), live 25.2048° N 55.2708° E | ONLINE telemetry, an interactive 0 m → 10,000 m vertical depth ruler, a 49-word Scroll Word illumination manifesto (#journey), a directional skill-morge expedition archive carousel (#archive), and PEOPLE · PLACES · OCEANS · IDEAS field dossiers with a rotating neon-orbit-border (#stories).",
        "tags": [
          "Oceanographic Journal",
          "Scroll Word & Morge",
          "Original WebP Art"
        ]
      },
      "zh": {
        "name": "Atlas Ocean Log",
        "desc": "双层海平面海洋科考与叙事专题模板《01 / OCEAN LOG — Small Stories / Vast Oceans》，配备 4 张原创 WebP 插画（满月与海岸灯塔下托起红帆木船的绯红巨鲸、暮色长须鲸与深海鲸群）、25.2048° N 55.2708° E | ONLINE 遥测顶栏、0 m 至 10,000 m 垂直深度标尺、49 词随滚动逐词点亮的 Scroll Word 宣言（#journey）、skill-morge 双向科考档案轮播（#archive）及带 neon-orbit-border 流光边框的 PEOPLE · PLACES · OCEANS · IDEAS 指南针档案（#stories）。",
        "tags": [
          "海洋科考日志",
          "逐词滚动与双向轮播",
          "原创 WebP 插画"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "HTML5 / CSS3 / Vanilla JS thuần"
        ],
        [
          "Gói tải",
          "10 files · 4 ảnh WebP tự tạo (518 KB ZIP)"
        ],
        [
          "Tương tác",
          "Thước độ sâu 0–10,000 m · Scroll Word · Morge carousel · Neon Orbit"
        ],
        [
          "Phạm vi",
          "Tạp chí hải dương học & nhật ký thám hiểm · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Plain HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "10 files · 4 original WebP plates (518 KB ZIP)"
        ],
        [
          "Interaction",
          "0–10,000 m depth ruler · Scroll Word · Morge carousel · Neon Orbit"
        ],
        [
          "Scope",
          "Oceanographic journal & field archive · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "原生 HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "下载包",
          "10 个文件 · 4 张原创 WebP 插画（518 KB ZIP）"
        ],
        [
          "交互",
          "0–10,000 m 深度标尺 · 逐词点亮 · Morge 轮播 · 流光边框"
        ],
        [
          "范围",
          "海洋科考与故事专题 · 零构建步骤"
        ]
      ]
    }
  },
  t95: {
    "slug": "lauberhorn-ridge",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Lauberhorn Ridge",
        "desc": "Dashboard hướng dẫn cung đường leo núi một màn hình tự chứa trong một file HTML duy nhất cho cung đường \"Lauberhorn Ridge\" (trên Interlaken, Thụy Sĩ) dưới góc nhìn của người leo núi \"Mira Holt\": ảnh nền 16:10 (1728×1080) rừng thông rụng lá vàng cùng hồ băng ngọc lam dưới đỉnh núi tuyết, chồng khít bởi video flycam 10 giây lặp mượt (width 111.11%, left -5.556%, tự hiện dần 0.8s), khung tọa độ 1440×900 (--u), phông Inter Tight 300/400 + JetBrains Mono 500 viết hoa kèm tiền tố \"::\", các thẻ kính kem mờ rgba(244,240,233,.94) (blur 14px, không đổ bóng) gồm ô logo hoa thị 6 cánh (15, 14), viên thuốc Mira Holt (62, 14), tiêu đề 96px (20, 86), thẻ tìm kiếm \"Hey, Mira!\" (15, 462), bản đồ 16 đường đồng mức ::POINTS OF INTEREST (15, 612), thẻ ảnh 211 Photos (383, 612), biểu đồ ::ALTITUDE 4 tab (728, 612), đồng hồ ::WEATHER 19° (1126, 12), 3 ô ::TRAIL INFO (1126, 402) và hoạt ảnh Web Animations 2.8 giây.",
        "tags": [
          "Alpine Trail Dashboard",
          "Cream Glass Telemetry",
          "Single-File HTML"
        ]
      },
      "en": {
        "name": "Lauberhorn Ridge",
        "desc": "A self-contained single-file, one-screen hiking trail guide dashboard hero for the fictional Swiss alpine trail \"Lauberhorn Ridge\" (above Interlaken) seen by signed-in hiker \"Mira Holt\": a full-bleed 16:10 golden larch valley and turquoise glacial lake plate (1728×1080) overlaid by a seamless 10s forward/reverse drone glide video (laid at 111.11% width, left -5.556% with a 0.8s fade-in), a 1440×900 coordinate frame (--u), Inter Tight 300/400 and uppercase JetBrains Mono 500 typography with tight \"::\" prefixes, and shadow-free cream glass widgets (rgba(244,240,233,.94), 14px blur) including a six-spoke logo tile (15, 14), Mira Holt user pill (62, 14), 96px title (20, 86), \"Hey, Mira!\" search card (15, 462), 16-contour ::POINTS OF INTEREST map (15, 612), 211 Photos card (383, 612), 4-tab ::ALTITUDE chart (728, 612), ::WEATHER 19° semicircle gauge (1126, 12), ::TRAIL INFO stack (1126, 402), and a 2.8s Web Animations timeline.",
        "tags": [
          "Alpine Trail Dashboard",
          "Cream Glass Telemetry",
          "Single-File HTML"
        ]
      },
      "zh": {
        "name": "Lauberhorn Ridge",
        "desc": "瑞士因特拉肯上方《Lauberhorn Ridge》高山徒步路线指南仪表盘单文件自包含单屏首屏模板（登录徒步者 Mira Holt 视角）：16:10 金秋落叶松峡谷与碧绿冰川湖满版底图（1728×1080）叠加 0.8 秒淡入的 10 秒正反向无缝航拍视频（宽 111.11%、左偏移 -5.556%），基于 1440×900 坐标帧（--u），采用 Inter Tight 300/400 与带紧凑“::”前缀的 JetBrains Mono 500 大写排版，配备无投影奶油色毛玻璃卡片（rgba(244,240,233,.94)、14px 模糊），涵盖六辐星号标志块（15, 14）、Mira Holt 状态胶囊（62, 14）、96px 主标题（20, 86）、“Hey, Mira!”搜索卡（15, 462）、16 条等高线 ::POINTS OF INTEREST 地形图（15, 612）、211 Photos 照片卡（383, 612）、四标签 ::ALTITUDE 折线图（728, 612）、::WEATHER 19° 半圆仪表盘（1126, 12）、三栏 ::TRAIL INFO 信息卡（1126, 402）及 2.8 秒 Web Animations 入场动画。",
        "tags": [
          "徒步路线仪表盘",
          "奶油毛玻璃组件",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files · 20.4 KB ZIP"
        ],
        [
          "Phạm vi",
          "Trail guide dashboard hero 1 màn hình (1440×900) · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files · 20.4 KB ZIP"
        ],
        [
          "Scope",
          "One-screen trail guide dashboard hero (1440×900) · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files · 20.4 KB ZIP"
        ],
        [
          "范围",
          "单屏徒步路线仪表盘首屏（1440×900）· 零构建步骤"
        ]
      ]
    }
  },
  t94: {
    "slug": "vaultra",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Vaultra",
        "desc": "Hero tài chính crypto một màn hình tự chứa trong một file HTML duy nhất cho nền tảng \"Vaultra\" (\"Innovative Crypto Financial Solutions / For Any Investment Challenge\"): bầu trời đêm đen (#030208) với quả cầu hạt chấm bi khổng lồ phát sáng viền đỏ, xanh lam và magenta xoay chậm liên tục qua luồng video 4 giây tự hiện dần (0.85s) khớp khít trên ảnh tĩnh 1672×941, mặt nạ làm mờ hai bên trên màn hình siêu rộng và làm mờ đỉnh trên điện thoại, tiêu đề Inter Display 300 (~66px) trắng ở giữa chuyển sang gradient hồng-tím (#f49cd4 → #deb6ff) ở hai đầu, phông Poppins 400/500, thanh điều hướng kèm logo hai nét chéo \"//\", nút viên thuốc \"Sign up\" và \"Log In\", 4 chip đồng xu kính mờ (₿, Ξ, ₮, Hex) nằm trên đường sáng chéo, gợi ý cuộn chuột kèm nhãn cong \"USDT\"/\"ETH\", cùng bộ chọn tiền tệ EN · USD / EUR / JPY và hộp thoại kính mờ 3 chế độ.",
        "tags": [
          "Crypto Finance Hero",
          "Spinning Particle Globe",
          "Single-File HTML"
        ]
      },
      "en": {
        "name": "Vaultra",
        "desc": "A self-contained single-file, one-screen crypto finance landing hero for \"Vaultra\" (\"Innovative Crypto Financial Solutions / For Any Investment Challenge\"): a black night canvas (#030208) with a huge dotted particle globe rising from the bottom whose red, blue and magenta rim glows shimmer as it slowly spins via a seamless 4s video loop fading in (0.85s) over an identical 1672×941 still plate, ultra-wide side and phone top feather masks, an Inter Display 300 (~66px) headline with soft pink-to-lilac gradient ends (#f49cd4 → #deb6ff), Poppins 400/500 UI and body copy, a top navbar with a double-slash \"//\" mark, \"Sign up\" and \"Log In\" pills, four round glass coin chips (₿, Ξ, ₮, Hex) riding the diagonal light lines, a bottom mouse-scroll hint with curved \"USDT\" and \"ETH\" labels, plus an interactive EN · USD / EUR / JPY selector and 3-mode glassmorphic modal.",
        "tags": [
          "Crypto Finance Hero",
          "Spinning Particle Globe",
          "Single-File HTML"
        ]
      },
      "zh": {
        "name": "Vaultra",
        "desc": "加密金融平台《Vaultra》（\"Innovative Crypto Financial Solutions / For Any Investment Challenge\"）单文件自包含单屏首屏模板：深邃夜空背景（#030208）下巨型点状粒子地球从底部升起，红、蓝、洋红边缘辉光随 4 秒无缝循环视频缓慢旋转并在 1672×941 同构静帧上以 0.85 秒平滑淡入，配超宽屏两侧与手机端顶部羽化遮罩、中心纯白向两端粉紫渐变（#f49cd4 → #deb6ff）的 Inter Display 300（约 66px）主标题、Poppins 400/500 导航与正文、双斜杠“//”标志、\"Sign up\" 与 \"Log In\" 胶囊按钮、沿斜向光线分布的 4 枚圆形毛玻璃代币徽章（₿、Ξ、₮、Hex）、底部弧形“USDT”/“ETH”滚轮提示，以及 EN · USD / EUR / JPY 汇率切换菜单与三模式毛玻璃弹窗。",
        "tags": [
          "加密金融首屏",
          "旋转粒子地球",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files · 20.3 KB ZIP"
        ],
        [
          "Phạm vi",
          "Landing hero tài chính crypto 1 màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files · 20.3 KB ZIP"
        ],
        [
          "Scope",
          "One-screen crypto finance landing hero · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files · 20.3 KB ZIP"
        ],
        [
          "范围",
          "单屏加密金融着陆页首屏 · 零构建步骤"
        ]
      ]
    }
  },
  t93: {
    "slug": "gridwork-co",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Gridwork Co",
        "desc": "Hero onboarding tạo tài khoản một màn hình tự chứa trong một file HTML duy nhất cho sàn việc làm freelance \"Gridwork Co\" (\"What tools do you use? — We’ll connect you with the best jobs.\"): tỉ lệ artboard 1447×1087 (--u), thẻ ảnh nhà kính 55% bên trái kết hợp luồng video chuyển động lặp 10 giây tự hiện dần (0.8s), họa tiết 4×4 ô 61u ở góc trên-trái (ô cắt màu nền #FDFEFD tại (0,0) và 6 ô kính mờ blur 8u), dải kính mờ đáy 360u (blur 22u) kèm trích dẫn Sofia Hernández và 2 nút mũi tên tròn 59u, cùng biểu mẫu 432u bên phải gồm biểu trưng hai chiếc lá xanh rừng (#1F4D37), lưới 2×3 thẻ công cụ (Figma, Framer, Adobe XD, Webflow, Relume, Canva), nút viên thuốc \"Create account\" (#20513A) và hoạt ảnh xuất hiện ~2 giây bằng Web Animations API.",
        "tags": [
          "Freelance Marketplace",
          "Botanical Onboarding",
          "Single-File HTML"
        ]
      },
      "en": {
        "name": "Gridwork Co",
        "desc": "A self-contained single-file, one-screen create-account onboarding hero for the \"Gridwork Co\" freelance marketplace (\"What tools do you use? — We’ll connect you with the best jobs.\"): 1447×1087 artboard-proportional scale (--u), a 55% sunlit greenhouse photo card on the left overlaid by a 0.8s fade-in 10s camera-orbit video loop, a top-left 61u 4×4 corner tile pattern (#FDFEFD cut-out at (0,0) + six 8u-blur frosted tiles), a 360u bottom frosted forest-tint glass band with Sofia Hernández’s testimonial and two 59u outline arrow buttons, and a centred 432u form on the right with a two-leaf forest-green wordmark (#1F4D37), a 2×3 tool grid (Figma, Framer, Adobe XD, Webflow, Relume, Canva), a \"Create account\" pill (#20513A), and a ~2s Web Animations entrance timeline.",
        "tags": [
          "Freelance Marketplace",
          "Botanical Onboarding",
          "Single-File HTML"
        ]
      },
      "zh": {
        "name": "Gridwork Co",
        "desc": "自由职业市集《Gridwork Co》（\"What tools do you use? — We’ll connect you with the best jobs.\"）单文件自包含单屏注册引导首屏模板：基于 1447×1087 画布比例单位（--u），左侧 55% 阳光温室照片卡片叠加 0.8 秒淡入的 10 秒无缝环绕视频循环、左上角 61u 4×4 网格拼贴图案（(0,0) 处 #FDFEFD 镂空切角与 6 个 8u 磨砂玻璃方块）、底部 360u 森林绿渐变磨砂玻璃带及 Sofia Hernández 客户评价与双 59u 圆形箭头按钮；右侧居中 432u 表单配备双叶森林绿标志（#1F4D37）、2×3 真实工具图标网格（Figma、Framer、Adobe XD、Webflow、Relume、Canva）、\"Create account\" 胶囊按钮（#20513A）及约 2 秒 Web Animations 入场时间线。",
        "tags": [
          "自由职业市集",
          "植物风注册引导",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Create-account onboarding hero 1 màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen create-account onboarding hero · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏注册引导首屏 · 零构建步骤"
        ]
      ]
    }
  },
  t92: {
    "slug": "targo",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Targo",
        "desc": "Trang đích một trang hai phân đoạn (Hero + About) tự chứa trong một file HTML duy nhất cho hạ tầng kiểm thử phần mềm \"Targo\" (\"Scaling The Platform For Your Business\"): phông chữ Quantico (400 + 700), nền xám sáng #F2F1F0 chuyển mượt sang #F7F6F8, điểm nhấn xanh cyan #15BCDF (hover #3fd0ef, viền #0fa3c2), tiêu đề 6 bậc thang (SCALING / THE / PLATFORM / FOR / YOUR / BUSINESS), các nút vát góc clip-path polygon kèm vạch ngang 22×1px, hai luồng video tự động phát lại mỗi 1 giây kèm lớp phủ scrim bên trái trên desktop (Hero) và lớp phủ nhuộm màu #15BCDF mix-blend-mode: hue sát mép phải (About), cùng thanh điều hướng đáp ứng <= 700px.",
        "tags": [
          "Testing Infrastructure",
          "Chamfered Cyan UI",
          "Single-File HTML"
        ]
      },
      "en": {
        "name": "Targo",
        "desc": "A self-contained single-file, two-section (Hero + About) landing page for the \"Targo\" software testing infrastructure platform (\"Scaling The Platform For Your Business\"): Quantico (400 + 700) typography, #F2F1F0 to #F7F6F8 studio light-grey canvas, #15BCDF cyan accents (hover #3fd0ef, border #0fa3c2), a 6-line staircase hero headline (SCALING / THE / PLATFORM / FOR / YOUR / BUSINESS), chamfered clip-path polygon CTAs with a trailing 22×1px rule, dual autoplay-resilient videos with a desktop left scrim (Hero) and a flush-right #15BCDF mix-blend-mode: hue tint overlay (About), and a <= 700px responsive mobile menu.",
        "tags": [
          "Testing Infrastructure",
          "Chamfered Cyan UI",
          "Single-File HTML"
        ]
      },
      "zh": {
        "name": "Targo",
        "desc": "软件测试基础设施平台《Targo》（\"Scaling The Platform For Your Business\"）单文件自包含双章节（Hero + About）落地页模板：采用 Quantico（400 + 700）字体、#F2F1F0 至 #F7F6F8 浅灰渐变画布、#15BCDF 青色点缀（悬停 #3fd0ef、边框 #0fa3c2）、六行阶梯式主标题（SCALING / THE / PLATFORM / FOR / YOUR / BUSINESS）、带 22×1px 尾线的切角多边形按钮、每秒自动重试播放的双视频（首屏配桌面端左侧渐变遮罩，关于屏配右对齐 #15BCDF mix-blend-mode: hue 色相染色层），以及 <= 700px 响应式移动端导航菜单。",
        "tags": [
          "测试基础设施",
          "切角青色科技风",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Landing page 2 phân đoạn (Hero + About) · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "Two-section landing page (Hero + About) · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "双章节落地页（Hero + About）· 零构建步骤"
        ]
      ]
    }
  },
  t91: {
    "slug": "vanguard",
    "cat": "portfolio",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "VANGUARD",
        "desc": "Hero trang đích toàn màn hình một khung nhìn (h-screen) cho creative agency \"VANGUARD\" (\"World-Class Digital Collective — Design. Disrupt. Conquer.\") xây dựng bằng React 18, TypeScript, Tailwind CSS, Vite 6 và Lucide React (ArrowUpRight, Award, Crown, X): video nền lặp tự động toàn màn hình (object-cover), phông chữ trưng bày \"FSP DEMO - PODIUM Sharp 4.11\" (font-podium) kết hợp \"Inter\" (font-inter), tiêu đề 3 dòng cỡ clamp(2.8rem,8vw,7rem) xuất hiện phân tầng theo hoạt ảnh @keyframes fade-up (0s → 0.8s), huy hiệu Top-Rated Brand Studio, 3 chỉ số uy tín (250+ Brands Transformed · 95% Client Retention · 10+ Years in the Game), lớp phủ menu di động toàn màn hình (bg-black/95 backdrop-blur-sm) và hộp thoại Selected Works & Start a Brief tương tác.",
        "tags": [
          "Creative Agency",
          "React + Tailwind + Vite",
          "PODIUM Sharp & Video Hero"
        ]
      },
      "en": {
        "name": "VANGUARD",
        "desc": "A fullscreen single-viewport (h-screen) hero landing page for the \"VANGUARD\" creative agency (\"World-Class Digital Collective — Design. Disrupt. Conquer.\") built with React 18, TypeScript, Tailwind CSS, Vite 6, and Lucide React (ArrowUpRight, Award, Crown, X): a looping object-cover background video, \"FSP DEMO - PODIUM Sharp 4.11\" (font-podium) display typography paired with \"Inter\" (font-inter), a three-line clamp(2.8rem,8vw,7rem) headline with staggered @keyframes fade-up entrance delays (0s → 0.8s), a Top-Rated Brand Studio badge, three agency telemetry stats (250+ Brands Transformed · 95% Client Retention · 10+ Years in the Game), a fullscreen staggered mobile menu overlay (bg-black/95 backdrop-blur-sm), and an interactive Selected Works & Start a Brief dossier modal.",
        "tags": [
          "Creative Agency",
          "React + Tailwind + Vite",
          "PODIUM Sharp & Video Hero"
        ]
      },
      "zh": {
        "name": "VANGUARD",
        "desc": "创意设计机构《VANGUARD》（\"World-Class Digital Collective — Design. Disrupt. Conquer.\"）全屏单视口（h-screen）首屏落地页模板，基于 React 18、TypeScript、Tailwind CSS、Vite 6 与 Lucide React（ArrowUpRight、Award、Crown、X）构建：配备全屏 object-cover 循环背景视频、\"FSP DEMO - PODIUM Sharp 4.11\"（font-podium）展示字体搭配 \"Inter\"（font-inter）无衬线字体、带 @keyframes fade-up 阶梯式延迟（0s → 0.8s）的三行 clamp(2.8rem,8vw,7rem) 主标题、Top-Rated Brand Studio 荣誉徽章、三项核心数据（250+ Brands Transformed · 95% Client Retention · 10+ Years in the Game）、全屏毛玻璃移动端菜单（bg-black/95 backdrop-blur-sm），以及交互式作品集与项目简报弹窗。",
        "tags": [
          "创意设计机构",
          "React + Tailwind + Vite",
          "全屏视频首屏"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 / TypeScript / Tailwind CSS / Vite 6"
        ],
        [
          "Gói tải",
          "16 files (kèm bản dựng tĩnh built/)"
        ],
        [
          "Phạm vi",
          "Fullscreen Agency Hero · Responsive Mobile Menu & Dossier Modal"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 / TypeScript / Tailwind CSS / Vite 6"
        ],
        [
          "Package",
          "16 files (includes prebuilt built/ bundle)"
        ],
        [
          "Scope",
          "Fullscreen Agency Hero · Responsive Mobile Menu & Dossier Modal"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 / TypeScript / Tailwind CSS / Vite 6"
        ],
        [
          "下载包",
          "16 files（含预构建 built/ 静态包）"
        ],
        [
          "范围",
          "全屏创意机构首屏 · 响应式移动菜单与作品集弹窗"
        ]
      ]
    }
  },
  t90: {
    "slug": "cast-and-render",
    "cat": "portfolio",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Cast & Render",
        "desc": "Trang đích cuộn tua từng khung hình video tự chứa trong một file HTML duy nhất cho studio đối tượng 3D \"Cast & Render — 3D Object Studio\": tông màu thạch cao ấm #f2f0ec và mực than #0d0c0b, bộ nạp trước toàn bộ video MP4 241 khung hình all-intra vào bộ nhớ Blob (URL.createObjectURL) kèm thanh tiến trình LOADING %, thuật toán nội suy khung hình mượt (seekAt += gap * 0.115), 3 tấm nội dung chuyển cảnh Hermite smoothstep có vùng nghỉ hình tự nhiên (CUES dead zones), thanh HUD nhảy chương & đọc mã khung hình trực tiếp (FRM 001 / 241) cùng bảng thông tin Studio Sheet 3 tab tương tác (Morning Board · Studio & Farm · Start a Brief).",
        "tags": [
          "3D Object Studio",
          "Scroll-Scrubbed Video",
          "Single-File HTML"
        ]
      },
      "en": {
        "name": "Cast & Render",
        "desc": "A self-contained single-file scroll-scrubbed video landing page for the \"Cast & Render — 3D Object Studio\": warm plaster #f2f0ec and charcoal ink #0d0c0b palette, full-blob MP4 preloader (241 all-intra frames via fetch + URL.createObjectURL) with a live LOADING % bar, rAF frame-seeking interpolation (seekAt += gap * 0.115), three cross-fading editorial panels with Hermite smoothstep ramps and video-only dead zones (CUES), a live frame & chapter scrubber HUD (FRM 001 / 241), and an interactive 3-tab Studio Sheet modal (Morning Board · Studio & Farm · Start a Brief).",
        "tags": [
          "3D Object Studio",
          "Scroll-Scrubbed Video",
          "Single-File HTML"
        ]
      },
      "zh": {
        "name": "Cast & Render",
        "desc": "《Cast & Render — 3D Object Studio》单文件自包含滚动逐帧视频擦除落地页：采用暖石膏白 #f2f0ec 与炭墨黑 #0d0c0b 配色，配备将 241 帧全帧内（all-intra）MP4 完整预加载为本地 Blob（URL.createObjectURL）的 LOADING % 进度屏、rAF 平滑帧寻址插值（seekAt += gap * 0.115）、带纯视频留白区（CUES dead zones）的三段 Hermite 平滑渐变文案面板、实时帧号与章节跳转 HUD（FRM 001 / 241），以及包含 Morning Board、Studio & Farm 与 Start a Brief 的三标签交互式工作室面板。",
        "tags": [
          "3D 艺术工作室",
          "滚动逐帧视频",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Landing page tua khung hình video theo cuộn · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "Scroll-scrubbed video landing page · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "滚动逐帧视频落地页 · 零构建步骤"
        ]
      ]
    }
  },
  t89: {
    "slug": "reelmark",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Reelmark",
        "desc": "Hero trang đích một màn hình tự chứa trong một file HTML duy nhất cho chợ nhà sáng tạo video ngắn \"Reelmark\" (\"Captivate Crowds with Snackable Reels\") theo phong cách Soft Mint Studio (#F5F8EF nền trắng ngà ấm, #08482D xanh rừng đậm, #DAE7C7 huy hiệu bạc hà, #101410 tiêu đề đen đậm): khung 1440×1080 căn giữa (--u = min(100vw/1440, 100vh/1080)), tiêu đề Inter Tight 700 (88u / 92u), ghi chú vẽ tay Caveat 600 (\"Be seen / with clips\", \"Zero cost\") kèm mũi tên và nét gạch \"//\" tự vẽ, cùng băng chuyền 10 thẻ video cao uốn cong như mặt trong hình trụ (tự động trôi phải → trái 50u/s, kéo 1:1 và vẩy quán tính giảm tốc 95%/s) hiển thị đồng bộ 10 ô sản phẩm từ một lưới video MP4 + ảnh tĩnh WebP 5×2 duy nhất.",
        "tags": [
          "Creator Marketplace",
          "Curved Video Carousel",
          "Soft Mint Studio"
        ]
      },
      "en": {
        "name": "Reelmark",
        "desc": "A self-contained single-file, one-screen HTML landing hero for the \"Reelmark\" short-form video creator marketplace (\"Captivate Crowds with Snackable Reels\") in a soft mint studio aesthetic (#F5F8EF warm off-white, #08482D forest green, #DAE7C7 mint badge, #101410 headline): a centred 1440×1080 frame (--u = min(100vw/1440, 100vh/1080)), 88u / 92u Inter Tight 700 display typography, Caveat 600 handwritten notes (\"Be seen / with clips\", \"Zero cost\") with self-drawing SVG arrows and \"//\" strokes, and a curved cylindrical 10-card video carousel (50u/s right-to-left drift, 1:1 pointer drag, and 95%/s momentum decay) playing 10 cover-fitted product clips from a single synced 5×2 MP4 + WebP grid.",
        "tags": [
          "Creator Marketplace",
          "Curved Video Carousel",
          "Soft Mint Studio"
        ]
      },
      "zh": {
        "name": "Reelmark",
        "desc": "《Reelmark》短视频创作者市集（\"Captivate Crowds with Snackable Reels\"）单文件自包含单屏 HTML 首屏模板，采用柔和薄荷绿工作室风格（#F5F8EF 暖白底色、#08482D 深森林绿、#DAE7C7 薄荷绿徽章、#101410 墨黑主标题）：配备居中 1440×1080 画布（--u = min(100vw/1440, 100vh/1080)）、88u / 92u Inter Tight 700 标题排印、带自绘制 SVG 箭头与 \"//\" 笔触的 Caveat 600 手写批注（\"Be seen / with clips\"、\"Zero cost\"），以及如同圆柱内壁般弯曲的 10 卡片视频轮播（50u/s 从右向左平滑漂移、1:1 指针拖拽与 95%/s 惯性衰减），由单一同步的 5×2 MP4 + WebP 网格呈现 10 段不同产品短片。",
        "tags": [
          "短视频创作者市集",
          "曲面圆柱视频轮播",
          "薄荷绿工作室风"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Hero một màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen hero · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏首屏模板 · 零构建步骤"
        ]
      ]
    }
  },
  t88: {
    "slug": "melli",
    "cat": "education",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Melli",
        "desc": "Trang đích 5 phân đoạn điều khiển theo cuộn tự chứa trong một file HTML duy nhất cho khóa học nghệ thuật 3D \"Melli — Master 3D Artistry\" với chú ong mật 3D (BEE_GLB) bay lượn qua toàn trang dựng bằng Three.js 0.160.0: font Poppins (300–800), thanh điều hướng và huy hiệu Made by Melli cố định tự động đổi màu chữ trắng khi cuộn qua Section 02 nền bokeh tím đậm (body.on-dark), 4 bông hoa PNG tách nền hiệu ứng parallax (.flower--cosmos, .flower--hang, .flower--iris, .flower--passion) nghiêng và trôi theo cuộn, đôi cánh trước và cánh sau 3 lớp nhòe chuyển động tạo từ kết cấu WING_TEX vẽ trên canvas 1024×576, ánh sáng môi trường RoomEnvironment PMREM và đường bay nội suy mượt 5 điểm mốc theo cuộn (tự động chuyển sang quỹ đạo dọc riêng trên màn hình < 760px).",
        "tags": [
          "Khóa học 3D Artistry",
          "Three.js 0.160.0",
          "Ong mật 3D bay theo cuộn"
        ]
      },
      "en": {
        "name": "Melli",
        "desc": "A self-contained single-file, five-section scroll-driven HTML landing page for \"Melli — Master 3D Artistry\" featuring an interactive 3D honeybee (BEE_GLB) rendered in Three.js 0.160.0: Poppins (300–800) typography, a fixed navbar and Made by Melli badge that automatically invert to white over the dark violet macro-bokeh Section 02 (body.on-dark), four transparent botanical flower PNGs (.flower--cosmos, .flower--hang, .flower--iris, .flower--passion) with scroll-driven parallax drift and rotation, three-layer motion-blurred forewings and hindwings generated from a 1024×576 canvas-extracted WING_TEX alpha texture, a procedural RoomEnvironment PMREM light rig, and a five-keyframe cubic-eased flight path with dedicated desktop and < 760px mobile trajectories.",
        "tags": [
          "3D Artistry Course",
          "Three.js 0.160.0",
          "Scroll-Driven 3D Honeybee"
        ]
      },
      "zh": {
        "name": "Melli",
        "desc": "《Melli — Master 3D Artistry》3D 艺术大师课单文件自包含五屏滚动驱动 HTML 着陆页模板，内置基于 Three.js 0.160.0 渲染的 3D 蜜蜂（BEE_GLB）：采用 Poppins（300–800）字体排印、在滚入深紫微距散景第二屏（body.on-dark）时自动反色为纯白的固定顶栏与 Made by Melli 徽章、4 朵随滚动视差漂移旋转的透明花卉 PNG（.flower--cosmos、.flower--hang、.flower--iris、.flower--passion）、由 1024×576 Canvas 提取透明通道的 3 层运动模糊前后翅、RoomEnvironment PMREM 环境光照，以及包含桌面端与 < 760px 移动端专属轨迹的五关键帧平滑飞行路径。",
        "tags": [
          "3D 艺术课程",
          "Three.js 0.160.0",
          "滚动驱动 3D 蜜蜂"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Three.js 0.160.0"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Trang đích 3D 5 phân đoạn điều khiển theo cuộn · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Three.js 0.160.0"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "Five-section scroll-driven 3D landing page · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / Three.js 0.160.0"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "五屏滚动驱动 3D 着陆页 · 零构建步骤"
        ]
      ]
    }
  },
  t87: {
    "slug": "iris",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Iris",
        "desc": "Hero nền tối tự chứa trong một file HTML duy nhất cho trợ lý AI thông minh \"Iris\" (\"Introducing a / Smart AI Assistant\") với linh vật robot 3D tương tác dựng bằng Three.js r169: nền đen tuyền #0b0b11, thanh điều hướng kính mờ rgba(18,19,26,0.86), chữ Figtree (400–800), nút viên thuốc tím #8f66ff → #7c4dff, mô hình đầu cầu nối ăng-ten (HEAD_GLB) và hai cánh tay nổi (ARM_GLB) phủ vật liệu MeshPhysicalMaterial cùng viền sáng Fresnel tím oải hương, kính che mặt cong chia lưới cầu (bezel + glass), đôi mắt tím phát sáng theo dõi con trỏ chuột và chớp mắt tự nhiên mỗi 2.5–6 giây, môi trường studio PMREM 6 hộp sáng cầu và hậu kỳ UnrealBloomPass.",
        "tags": [
          "Trợ lý AI 3D",
          "Three.js r169",
          "Linh vật Robot tương tác"
        ]
      },
      "en": {
        "name": "Iris",
        "desc": "A self-contained single-file dark-mode HTML landing hero for the \"Iris\" AI assistant (\"Introducing a / Smart AI Assistant\") featuring an interactive 3D robot mascot rendered in Three.js r169: a #0b0b11 canvas, a blurred rgba(18,19,26,0.86) navbar, Figtree (400–800) typography, a #8f66ff → #7c4dff pill CTA, a spherical head (HEAD_GLB) and two floating arms (ARM_GLB) shaded with MeshPhysicalMaterial and lavender Fresnel rim shells, a tessellated spherical visor (bezel + glass), cursor-tracking violet eyes that blink every 2.5–6s, a six-sphere PMREM dark studio environment, and UnrealBloomPass post-processing.",
        "tags": [
          "3D AI Assistant",
          "Three.js r169",
          "Interactive Robot Mascot"
        ]
      },
      "zh": {
        "name": "Iris",
        "desc": "智能 AI 助手《Iris》（\"Introducing a / Smart AI Assistant\"）单文件自包含暗色模式 HTML 首屏模板，内置基于 Three.js r169 渲染的交互式 3D 机器人吉祥物：采用 #0b0b11 暗黑背景、rgba(18,19,26,0.86) 毛玻璃顶栏、Figtree（400–800）字体与 #8f66ff → #7c4dff 渐变胶囊按钮；球形头部（HEAD_GLB）与双悬浮手臂（ARM_GLB）配备 MeshPhysicalMaterial 材质与薰衣草紫 Fresnel 边缘光着色器、球面细分护目镜（bezel + glass）、实时跟随光标并在 2.5–6 秒间自然眨眼的紫色发光双眼、六球体 PMREM 暗房柔光箱环境及 UnrealBloomPass 辉光后处理。",
        "tags": [
          "3D AI 助手",
          "Three.js r169",
          "交互式机器人吉祥物"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Three.js r169"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện 3D tương tác một màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Three.js r169"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen interactive 3D hero · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / Three.js r169"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏交互式 3D 首屏 · 零构建步骤"
        ]
      ]
    }
  },
  t86: {
    "slug": "wander-far",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Wander Far",
        "desc": "Hero đặt chỗ du lịch biên tập một màn hình tự chứa trong một file HTML duy nhất cho trang du lịch hư cấu \"Wander far. Rest easy.\" trên nền trắng sạch #FEFEFE: bố cục tham chiếu 1446×1088 (--u = min(100vw/1446, max(100dvh/1088, .78px))), tiêu đề hai dòng 90u bằng Inter Display 700 (opsz 32, tracking -0.035em) kết hợp đoạn mở đầu căn phải #727274, 3 tab chuyển đổi có gạch chân xanh navy #0A2A72 (Stays · Flights · Experiences), thanh tìm kiếm 4 ô viền mảnh #E6E6E7 (Where to? · Molde | Dates · Jun 18 – Jun 24 | Travelers · 3 travelers | nút Search xanh vịnh #00286E) và khung ảnh toàn chiều rộng góc vuông chiếm phần cao còn lại của màn hình với ảnh tĩnh 16:9 cùng video lặp 5 giây cảnh vịnh hẹp Na Uy giờ xanh và nhãn vị trí \"Geirangerfjord, Norge · 62.10° N\".",
        "tags": [
          "Đặt chỗ du lịch",
          "Single-File HTML",
          "Vịnh hẹp Na Uy & Thanh tìm kiếm 4 ô"
        ]
      },
      "en": {
        "name": "Wander Far",
        "desc": "A self-contained single-file, one-screen editorial travel-booking landing hero for \"Wander far. Rest easy.\" on a clean #FEFEFE canvas: authored at 1446×1088 (--u = min(100vw/1446, max(100dvh/1088, .78px))), a 90u two-line Inter Display 700 headline (opsz 32, -0.035em tracking) paired with a right-aligned #727274 lede, three line-icon tabs with a #0A2A72 active underline (Stays · Flights · Experiences), a hairline-bordered #E6E6E7 four-cell search bar (Where to? · Molde | Dates · Jun 18 – Jun 24 | Travelers · 3 travelers | #00286E fjord-navy Search button), and a square-cornered full-width photo panel absorbing spare viewport height with a 16:9 blue-hour Norwegian fjord still, a 5s looping video overlay, and a bottom-left location chip (\"Geirangerfjord, Norge · 62.10° N\").",
        "tags": [
          "Travel Booking",
          "Single-File HTML",
          "Norwegian Fjord & 4-Cell Search Bar"
        ]
      },
      "zh": {
        "name": "Wander Far",
        "desc": "《Wander far. Rest easy.》单文件自包含单屏杂志风旅行预订首屏模板，采用纯净 #FEFEFE 白底与 1446×1088 参考比例缩放（--u = min(100vw/1446, max(100dvh/1088, .78px))）：配备 90u 双行 Inter Display 700 紧凑大标题（opsz 32，字距 -0.035em）与右对齐 #727274 导语、带 #0A2A72 激活下划线的三项线性图标标签页（Stays · Flights · Experiences）、#E6E6E7 细线分隔四格搜索栏（Where to? · Molde | Dates · Jun 18 – Jun 24 | Travelers · 3 travelers | #00286E 峡湾深蓝 Search 按钮），以及自动填充剩余视口高度的直角全宽摄影面板（含 16:9 挪威峡湾蓝调时刻底图、5 秒静音循环视频叠加层与左下角 \"Geirangerfjord, Norge · 62.10° N\" 坐标铭牌）。",
        "tags": [
          "旅行预订",
          "单文件 HTML",
          "挪威峡湾视频与四格搜索栏"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện tĩnh một màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen static interface · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏静态界面 · 零构建步骤"
        ]
      ]
    }
  },
  t85: {
    "slug": "murmur",
    "cat": "entertainment",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "murmur",
        "desc": "Hero trang đích một màn hình tự chứa trong một file HTML duy nhất cho chương trình podcast hàng ngày \"murmur\" (\"Daily Murmur Podcast\") với khung cảnh giờ xanh (blue hour) nhìn qua khung cửa sổ căn hộ đẫm mưa, đường chân trời thành phố mờ ảo sắc tím-hồng và tán lá monstera ở hai góc dưới: khung hình 1440×900 co giãn phủ kín màn hình (--u = max(100vw/1440, 100vh/900)), tấm ảnh nền 16:10 khớp chính xác với video lặp 16:9 đệm gương hai bên (rộng 111.11%, left -5.556%) cùng 2 lớp ánh sáng hòa trộn screen (quầng sáng thành phố thở 5.2s và vệt đèn xe quét ngang 7s), chữ tiêu đề Newsreader 500 139px kết hợp Inter 400/500 và IBM Plex Mono 400, thẻ trình phát kính xanh navy 623.5×190 với 62 thanh sóng âm chuyển sắc #5560FF → #86A2FF → #A083FF và hàng 4 biểu tượng nền tảng podcast.",
        "tags": [
          "Podcast hàng ngày",
          "Single-File HTML",
          "Cửa sổ mưa & Sóng âm 62 thanh"
        ]
      },
      "en": {
        "name": "murmur",
        "desc": "A self-contained single-file, one-screen HTML landing hero for the daily podcast \"murmur\" (\"Daily Murmur Podcast\") set at blue hour through a rain-streaked apartment window with a violet-pink city skyline, warm bokeh lights, and lower-corner monstera leaves: authored on a 1440×900 cover-scaled frame (--u = max(100vw/1440, 100vh/900)), a 16:10 background plate aligned with a mirror-padded 16:9 looping video (111.11% width, left -5.556%) and two screen-blended lighting layers (5.2s breathing city bloom and 7s diagonal headlight sweep), a 139px Newsreader 500 wordmark paired with Inter 400/500 and IBM Plex Mono 400, a 623.5×190 deep navy glass player card with a 62-bar breathing waveform (#5560FF → #86A2FF → #A083FF), and a four-icon podcast directory row.",
        "tags": [
          "Daily Podcast",
          "Single-File HTML",
          "Rainy Window & 62-Bar Waveform"
        ]
      },
      "zh": {
        "name": "murmur",
        "desc": "每日播客节目《murmur》（\"Daily Murmur Podcast\"）单文件自包含单屏 HTML 首屏模板，呈现蓝调时刻透过雨痕公寓窗户望向紫粉城市天际线、温暖散景灯光与底角龟背竹叶的静谧电影感：采用 1440×900 覆盖缩放画布（--u = max(100vw/1440, 100vh/900)）、16:10 背景底图与两侧镜像填充 16:9 循环视频精确重合（宽 111.11%、left -5.556%）及两层滤色混合光效（5.2 秒呼吸城市霓虹光晕与 7 秒斜向扫光）、139px Newsreader 500 衬线字标搭配 Inter 400/500 与 IBM Plex Mono 400、623.5×190 深海军蓝毛玻璃播放器卡片（含 #5560FF → #86A2FF → #A083FF 渐变 62 条呼吸音频波形）以及四枚通用播客平台图标栏。",
        "tags": [
          "每日播客",
          "单文件 HTML",
          "雨窗视频与 62 轨音频波形"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện tĩnh một màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen static interface · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏静态界面 · 零构建步骤"
        ]
      ]
    }
  },
  t84: {
    "slug": "eclipsio",
    "cat": "portfolio",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Eclipsio",
        "desc": "Hero trang đích một khung nhìn tự chứa trong một file HTML duy nhất cho trình tạo trang thương hiệu cá nhân Eclipsio (\"Launch a Personal Brand That Outshines Every Résumé\") trên nền không gian đen tuyệt đối #000000 với nhật thực toàn phần rực sáng vành nhật hoa cam hổ phách: hệ tỷ lệ tham chiếu 1448×1086 (--u = min(100vw/1448, 100dvh/1086)), tấm ảnh nền 1448×1086 neo đáy khớp tuyệt đối với video lặp 1280×720 đệm gương hai bên (aspect-ratio 1930/1086), huy hiệu kính ấm 43.9u viền cam chiếu sáng từ góc dưới trái kèm chấm đào #f7c69b, tiêu đề hai dòng Inter 750 78.8u/81u, bộ đôi nút CTA 55.4u (#f28a2a → #ec7a1c) và dải kính mờ 892×56u chạy marquee vô tận 46 giây với 5 logo đối tác hư cấu dùng Poppins 600.",
        "tags": [
          "Thương hiệu cá nhân",
          "Single-File HTML",
          "Nhật thực & Marquee Kính mờ"
        ]
      },
      "en": {
        "name": "Eclipsio",
        "desc": "A self-contained single-file, one-screen HTML landing hero for the personal-website builder Eclipsio (\"Launch a Personal Brand That Outshines Every Résumé\") set in pure black #000000 space above a blazing amber-orange total solar eclipse: authored on a 1448×1086 reference (--u = min(100vw/1448, 100dvh/1086)) with a bottom-anchored 1448×1086 eclipse plate aligned with a mirror-padded 1280×720 looping video (aspect-ratio 1930/1086), a 43.9u warm-glass badge with a #f7c69b peach dot and lower-left orange rim, a two-line 78.8u/81u Inter 750 headline, 55.4u dual CTA pills (#f28a2a → #ec7a1c), and an 892×56u frosted-glass 46s infinite marquee of five fictional partner logos in Poppins 600.",
        "tags": [
          "Personal Website Builder",
          "Single-File HTML",
          "Solar Eclipse & Glass Marquee"
        ]
      },
      "zh": {
        "name": "Eclipsio",
        "desc": "Eclipsio 个人品牌建站工具（\"Launch a Personal Brand That Outshines Every Résumé\"）单文件自包含单屏 HTML 首屏模板，呈现纯黑 #000000 太空与底部升起的琥珀橙日全食日冕：采用 1448×1086 参考比例（--u = min(100vw/1448, 100dvh/1086)）、底部锚定的 1448×1086 日食底图与两侧镜像填充 1280×720 循环视频精确对齐（aspect-ratio 1930/1086）、带 #f7c69b 发光桃色圆点与左下橙色描边的 43.9u 暖色玻璃徽章、78.8u/81u 双行 Inter 750 主标题、55.4u 双胶囊按钮（#f28a2a → #ec7a1c）以及 892×56u 磨砂玻璃 46 秒无限滚动 Poppins 600 虚构合作伙伴标志条。",
        "tags": [
          "个人品牌建站",
          "单文件 HTML",
          "日全食视频与磨砂跑马灯"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện tĩnh một màn hình · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "One-screen static interface · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "单屏静态界面 · 零构建步骤"
        ]
      ]
    }
  },
  t83: {
    "slug": "meadowbell",
    "cat": "entertainment",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Meadowbell",
        "desc": "Hero trang đích tự chứa trong một file HTML duy nhất cho loạt phim hoạt hình nông trại thiếu nhi \"Hollyoak's Plucky Sprout Squad\" của xưởng phim Meadowbell theo phong cách anime vẽ tay nắng chiều: khung hình 1440×1280 (tỷ lệ 9:8, --u = 100vw/1440), ảnh nền đồi cỏ 2160×1920 khớp chính xác với video lặp vuông 960×960 đệm gương (rộng 100%, cao 112.5%, top -6.25%), chữ tiêu đề tròn trịa Grandstander 900 trắng kết hợp Inter 400/500 và nút xanh lá #5b875c, chuỗi hoạt ảnh vào trang bằng Web Animations API, cùng dải 3 thẻ tập phim CHAPTERS mở hộp thoại xem trước tương tác.",
        "tags": [
          "Hoạt hình thiếu nhi",
          "Single-File HTML",
          "Video 9:8 & Web Animations"
        ]
      },
      "en": {
        "name": "Meadowbell",
        "desc": "A self-contained single-file HTML landing hero for the animated kids' farming series \"Hollyoak's Plucky Sprout Squad\" from Meadowbell Studio with a hand-painted sunny anime hillside aesthetic: a 1440×1280 (9:8) frame (--u = 100vw/1440), a 2160×1920 hillside plate aligned pixel-for-pixel with a mirror-padded 960×960 looping video (100% width, 112.5% height, top -6.25%), white Grandstander 900 display type paired with Inter 400/500 and #5b875c button green, a one-shot Web Animations entrance timeline, and a three-card CHAPTERS row with interactive preview modals.",
        "tags": [
          "Animated Kids' Series",
          "Single-File HTML",
          "9:8 Video & Web Animations"
        ]
      },
      "zh": {
        "name": "Meadowbell",
        "desc": "Meadowbell 动画工作室儿童农场动画剧集《Hollyoak's Plucky Sprout Squad》单文件自包含 HTML 首屏模板，呈现阳光手绘吉卜力风山坡午后景致：采用 1440×1280（9:8，--u = 100vw/1440）比例画布、2160×1920 山坡底图与镜像填充 960×960 循环视频精确对齐（宽 100%、高 112.5%、top -6.25%）、纯白 Grandstander 900 标题字体搭配 Inter 400/500 与 #5b875c 绿字胶囊按钮、一次性 Web Animations 入场时间线，以及带交互预览弹窗的三卡片 CHAPTERS 剧集栏。",
        "tags": [
          "儿童农场动画",
          "单文件 HTML",
          "9:8 视频与 Web Animations"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện tĩnh · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "Static interface · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "静态界面 · 无需构建步骤"
        ]
      ]
    }
  },
  t82: {
    "slug": "oceanpulse",
    "cat": "education",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "OceanPulse",
        "desc": "Hero toàn màn hình (100svh, không thanh cuộn) tự chứa trong một file HTML duy nhất cho tổ chức phi lợi nhuận bảo tồn biển OceanPulse với phông Plus Jakarta Sans: bố cục 2 cột đồng bộ thứ tự DOM đặc biệt (.hero__media đứng trước .hero__left không tạo stacking context để nút burger z-index 70 nổi trên ngăn kéo menu z-index 60), tiêu đề Saving Oceans, Uniting The Coastline với chữ Oceans, phủ ảnh mặt nước biển xanh sâu, thẻ video rạn san hô từ trên cao kèm 2 điểm chú thích Pure Waters & Coral Bed, cụm mạng xã hội khuyết góc dưới phải và ngăn kéo menu trượt bất đối xứng tự đo độ tương phản nút đóng X.",
        "tags": [
          "Bảo tồn đại dương",
          "Single-File HTML",
          "Video & Menu trượt"
        ]
      },
      "en": {
        "name": "OceanPulse",
        "desc": "A self-contained single-file HTML full-viewport hero (100svh, zero scroll) for the OceanPulse ocean-conservation nonprofit set in Plus Jakarta Sans: a two-column grid with deliberate DOM ordering (.hero__media before stacking-context-free .hero__left so the z-index 70 burger rises above the z-index 60 nav sheet), a Saving Oceans, Uniting The Coastline headline with an image-filled Oceans, highlight, an aerial reef video card with Pure Waters and Coral Bed callout markers, a notched bottom-right social pill and an asymmetric slide-in menu sheet with live burger contrast detection.",
        "tags": [
          "Ocean Conservation",
          "Single-File HTML",
          "Video & Slide Sheet"
        ]
      },
      "zh": {
        "name": "OceanPulse",
        "desc": "采用 Plus Jakarta Sans 字体的 OceanPulse 海洋保护非营利组织单文件自包含 HTML 全屏首屏（100svh 零滚动）：双列网格配合刻意设计的 DOM 顺序（.hero__media 置于不创建层叠上下文的 .hero__left 之前，使 z-index 70 汉堡按钮浮于 z-index 60 导航抽屉之上）、带深海图像填充“Oceans,”高亮的 Saving Oceans, Uniting The Coastline 主标题、含 Pure Waters 与 Coral Bed 标注点的珊瑚礁航拍视频卡片、右下角内凹社交胶囊，以及具备实时 X 按钮对比度检测的非对称侧滑菜单抽屉。",
        "tags": [
          "海洋保护公益",
          "单文件 HTML",
          "航拍视频与侧滑菜单"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Gói tải",
          "4 files"
        ],
        [
          "Phạm vi",
          "Giao diện tĩnh · không cần bước build"
        ]
      ],
      "en": [
        [
          "Format",
          "Single-file HTML5 / CSS3 / Vanilla JS"
        ],
        [
          "Package",
          "4 files"
        ],
        [
          "Scope",
          "Static interface · zero build step"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML5 / CSS3 / 原生 JS"
        ],
        [
          "下载包",
          "4 files"
        ],
        [
          "范围",
          "静态界面 · 无需构建步骤"
        ]
      ]
    }
  },
  t81: {
    "slug": "synapsex",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "SynapseX",
        "desc": "Trang đích đa phân đoạn cho giao diện thần kinh AI tương lai SynapseX trên nền đen #000000 với chữ trắng toàn bộ bằng font Space Mono (kèm chữ chìm TRANSCENDENCE bằng Anton SC), dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và Framer Motion: video Hero tua tiến/lùi theo chuột ngang (seeked-chained, độ nhạy 0.8), 4 phân đoạn video lặp toàn màn hình, hiệu ứng giải mã ký tự ScrambleIn / ScrambleText (Brain / And Body — One / Network), logo đối xứng xoay 4 chiều SynapseXLogo, thanh điều hướng viên thuốc mở rộng lò xo (48px → 290px), đoạn văn 3D perspective (rotateX 24deg), lưới Performance Metrics (2.4ms, 99.7%, 140B), Adaptive Intelligence 4 cột và Architecture 3 tầng.",
        "tags": [
          "Neural-AI Interface",
          "Mouse-Scrub Video",
          "Space Mono + Motion"
        ]
      },
      "en": {
        "name": "SynapseX",
        "desc": "A multi-section futuristic neural-AI interface landing site for SynapseX on pure black #000000 with Space Mono typography (and an Anton SC TRANSCENDENCE watermark), built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and Framer Motion: a mouse-scrubbed hero video (seeked-chained delta scrubbing at 0.8 sensitivity), four full-viewport looping video sections, ScrambleIn / ScrambleText character decoding (Brain / And Body — One / Network), a 4-fold rotationally symmetric SynapseXLogo, a spring-expanding menu pill (48px → 290px), scroll-driven 3D perspective text (rotateX 24deg), Performance Metrics (2.4ms, 99.7%, 140B), a 4-column Adaptive Intelligence grid and a 3-layer Architecture stack.",
        "tags": [
          "Neural-AI Interface",
          "Mouse-Scrub Video",
          "Space Mono + Motion"
        ]
      },
      "zh": {
        "name": "SynapseX",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 Framer Motion 构建的未来感神经 AI 接口（SynapseX）纯黑 #000000 多章节着陆页，全站采用 Space Mono 等宽字体与 Anton SC 巨幅 TRANSCENDENCE 径向水印：涵盖鼠标横向拖拽首屏视频（0.8 灵敏度 seeked 链式寻帧）、四段全屏循环视频章节、ScrambleIn / ScrambleText 字符解码标题（Brain / And Body — One / Network）、四重旋转对称 SynapseXLogo、弹簧伸缩菜单胶囊（48px → 290px）、滚动驱动 3D 透视文字（rotateX 24deg）、性能指标（2.4ms、99.7%、140B）、四列自适应智能网格与三层架构卡片。",
        "tags": [
          "神经AI接口",
          "鼠标拖拽视频",
          "Space Mono + 动效"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "14 file · 114.4 KB ZIP"
        ],
        [
          "Tương tác & Bố cục",
          "Video Hero tua chuột · ScrambleIn/ScrambleText · 5 phân đoạn + Footer video"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "14 files · 114.4 KB ZIP"
        ],
        [
          "Interaction & Layout",
          "Mouse-scrub hero video · ScrambleIn/ScrambleText · 5 sections + video footer"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "14 个文件 · 114.4 KB ZIP"
        ],
        [
          "交互与布局",
          "鼠标拖拽首屏视频 · ScrambleIn/ScrambleText · 五大章节 + 视频页脚"
        ]
      ]
    }
  },
  t80: {
    "slug": "cozypaws",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "CozyPaws",
        "desc": "Hero cửa hàng thú cưng CozyPaws một khung nhìn (h-screen, không cuộn) dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4, Lucide React và bộ đôi font DM Serif Display + Inter trên nền xanh bạc hà #EFFDF0, xanh đậm #1a3d1a và cam #E86A10: 3 bố cục đáp ứng chuyên biệt (mobile <md, tablet md–lg, desktop lg+), tiêu đề Everything / Your Pets Love nhảy từng từ (.animate-word-pop), thẻ sản phẩm Cozy Cat House ($49.99), thẻ video đánh giá TikTok/YouTube, cụm 3 ảnh thú cưng đáy (flex-1 / flex-[1.265] / flex-1) kèm lớp phủ 98K+, nút Explore Products và điểm 4.6★.",
        "tags": [
          "Pet Store Hero",
          "3-Tier Responsive",
          "Staggered Animations"
        ]
      },
      "en": {
        "name": "CozyPaws",
        "desc": "A viewport-height (h-screen, no scroll) CozyPaws pet store hero built with React 18, TypeScript, Vite 6, Tailwind CSS v4, Lucide React and Google Fonts DM Serif Display + Inter on a light mint #EFFDF0 canvas with #1a3d1a dark green and #E86A10 orange accents: three dedicated responsive layouts (mobile <md, tablet md–lg, desktop lg+), staggered .animate-word-pop Everything / Your Pets Love typography, a floating Cozy Cat House ($49.99) product card, a TikTok/YouTube review video card, and a 3-panel bottom pet gallery (flex-1 / flex-[1.265] / flex-1) with 98K+, Explore Products and 4.6★ overlays.",
        "tags": [
          "Pet Store Hero",
          "3-Tier Responsive",
          "Staggered Animations"
        ]
      },
      "zh": {
        "name": "CozyPaws",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4、Lucide React 与 Google Fonts DM Serif Display + Inter 构建的 CozyPaws 宠物商店单屏（h-screen 无滚动）首屏：采用 #EFFDF0 浅薄荷绿背景、#1a3d1a 深绿与 #E86A10 活力橙配色，涵盖移动（<md）、平板（md–lg）与桌面（lg+）三套响应式布局、Everything / Your Pets Love 逐词弹跳标题（.animate-word-pop）、Cozy Cat House ($49.99) 商品卡、TikTok/YouTube 测评视频卡，以及带 98K+、Explore Products 与 4.6★ 浮层的底部三栏宠物画廊（flex-1 / flex-[1.265] / flex-1）。",
        "tags": [
          "宠物商店首屏",
          "三端响应式布局",
          "错峰关键帧动效"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "14 file · 68.0 KB ZIP"
        ],
        [
          "Bố cục & Hoạt ảnh",
          "3 bố cục lg+/md/<md · 9 lớp keyframe 100ms–1200ms · hộp thoại giỏ hàng"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "14 files · 68.0 KB ZIP"
        ],
        [
          "Layout & Motion",
          "3 breakpoints lg+/md/<md · 9 keyframes 100ms–1200ms · quick-shop modals"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "14 个文件 · 68.0 KB ZIP"
        ],
        [
          "布局与动效",
          "lg+/md/<md 三端布局 · 9 组 100ms–1200ms 关键帧 · 快速加购弹窗"
        ]
      ]
    }
  },
  t79: {
    "slug": "securify",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "securify",
        "desc": "Hero trang đích SaaS bảo mật dữ liệu (data-security SaaS) toàn màn hình dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và font Readex Pro (300–700): video nền lặp toàn khung nhìn kèm dải chuyển sắc đen đáy (h-48), thanh điều hướng viên thuốc nổi bg-neutral-900/90 backdrop-blur với logo SVG 4 góc phần tư trắng 256×256 + chữ thường securify, 4 liên kết trung tâm (platform, solutions, company, support) và nút get started trắng, ba chữ tiêu đề khổng lồ xếp lệch toàn chữ thường protect / your / data (.hero-title 14vw/13vw, tracking -0.04em, line-height 0.95) cùng 3 cụm thống kê vạch chéo (+65k startups use, +1.5b gb data was protected, +300k downloads).",
        "tags": [
          "Data Security SaaS",
          "Staggered Typography",
          "Monochrome Video Hero"
        ]
      },
      "en": {
        "name": "securify",
        "desc": "A fullscreen data-security SaaS landing page hero built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and Google Font Readex Pro (300–700): a looping full-viewport background video with a bottom black fade gradient (h-48), floating bg-neutral-900/90 backdrop-blur navbar pills with a custom 256×256 4-quadrant white SVG mark + lowercase securify brand, four desktop nav links (platform, solutions, company, support) and a white get started pill, three giant staggered lowercase .hero-title words (protect / your / data at 14vw/13vw, -0.04em tracking, 0.95 line-height) and three diagonal-divider stat blocks (+65k startups use, +1.5b gb data was protected, +300k downloads).",
        "tags": [
          "Data Security SaaS",
          "Staggered Typography",
          "Monochrome Video Hero"
        ]
      },
      "zh": {
        "name": "securify",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 Google Font Readex Pro（300–700）构建的全屏数据安全 SaaS 着陆页首屏：配备全屏循环背景视频与底部黑色渐变遮罩（h-48）、bg-neutral-900/90 backdrop-blur 悬浮胶囊导航栏（含 256×256 四象限纯白 SVG 标志与小写 securify 品牌名、platform / solutions / company / support 导航项及白色 get started 按钮）、三组巨幅错落全小写 .hero-title 主标题（protect / your / data，14vw/13vw，字距 -0.04em，行高 0.95）以及三组带 ±20° 斜线分隔的数据指标块（+65k startups use、+1.5b gb data was protected、+300k downloads）。",
        "tags": [
          "数据安全 SaaS",
          "错落大字排印",
          "黑白视频首屏"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Readex Pro (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "14 file · 63.6 KB ZIP"
        ],
        [
          "Bố cục & Tương tác",
          "Tiêu đề xếp lệch protect/your/data · 3 khối số liệu vạch chéo · hộp thoại đơn sắc"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Readex Pro (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "14 files · 63.6 KB ZIP"
        ],
        [
          "Layout & Interaction",
          "Staggered protect/your/data type · 3 diagonal stat blocks · monochrome modals"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Readex Pro（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "14 个文件 · 63.6 KB ZIP"
        ],
        [
          "布局与交互",
          "protect/your/data 错落大字 · 三组斜线统计块 · 单色交互弹窗"
        ]
      ]
    }
  },
  t78: {
    "slug": "lumora",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Lumora",
        "desc": "Hero ứng dụng chánh niệm và tập trung (Mindfulness & Focus) điện ảnh toàn màn hình dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4, Lucide React và font Instrument Serif (ital@0;1): 4 video nền lặp toàn khung nhìn (Golden Hour, Still Water, Deep Woods, Quiet Dawn) chuyển cảnh crossfade 1000ms kèm khóa chống bấm dồn 1000ms, lớp phủ PNG cửa sổ tàu hỏa lắc nhẹ liên tục (train-bob 3s, scale 1.03), bề mặt kính lỏng .liquid-glass viền 1.4px, chế độ chữ tối #182C41 tự động khi chọn Deep Woods, ô nhập email Get Early Access, menu di động phân tầng và dải thống kê đáy.",
        "tags": [
          "Mindfulness & Focus",
          "4-Video Crossfade",
          "Liquid Glass UI"
        ]
      },
      "en": {
        "name": "Lumora",
        "desc": "A fullscreen cinematic mindfulness and focus app hero built with React 18, TypeScript, Vite 6, Tailwind CSS v4, Lucide React and Google Font Instrument Serif (ital@0;1): four stacked looping background videos (Golden Hour, Still Water, Deep Woods, Quiet Dawn) with 1000ms crossfade switching and cooldown locking, a continuous train-bob transparent PNG window overlay (3s, scale 1.03), 1.4px masked .liquid-glass pills, automatic 700ms #182C41 dark text mode on Deep Woods, an inline Get Early Access email pill, a staggered mobile overlay menu and bottom community stats.",
        "tags": [
          "Mindfulness & Focus",
          "4-Video Crossfade",
          "Liquid Glass UI"
        ]
      },
      "zh": {
        "name": "Lumora",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4、Lucide React 与 Google Font Instrument Serif（ital@0;1）构建的全屏电影级正念与专注应用首屏：配备四段全屏循环视频（Golden Hour、Still Water、Deep Woods、Quiet Dawn）1000ms 交叉渐变与冷却防抖锁、持续 3s 轻柔浮动的 train-bob 透明车窗 PNG 叠加层（scale 1.03）、1.4px 遮罩边框 .liquid-glass 液态玻璃胶囊、Deep Woods 场景 700ms #182C41 深色文字模式、Get Early Access 邮箱胶囊、错峰移动端全屏菜单及底部统计栏。",
        "tags": [
          "正念与专注",
          "四视频交叉渐变",
          "液态玻璃界面"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Instrument Serif (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "14 file · 66.9 KB ZIP"
        ],
        [
          "Tương tác",
          "Chuyển 4 cảnh video 1000ms · lớp phủ train-bob · chữ #182C41 ở Deep Woods · menu z-50"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Instrument Serif (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "14 files · 66.9 KB ZIP"
        ],
        [
          "Interaction",
          "4-scene 1000ms video switcher · train-bob PNG overlay · #182C41 Deep Woods mode · z-50 menu"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Instrument Serif（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "14 个文件 · 66.9 KB ZIP"
        ],
        [
          "交互",
          "四场景 1000ms 视频切换 · train-bob 叠加层 · Deep Woods #182C41 模式 · 全屏菜单"
        ]
      ]
    }
  },
  t77: {
    "slug": "neuralkinetics",
    "cat": "commerce",
    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "NeuralKinetics",
        "desc": "Hero thẻ ngân hàng số toàn cầu và hệ thống sinh học thần kinh thích ứng tối giản đen-trắng (#ffffff / #000000) dựng bằng React 19, Vite 6, Framer Motion (motion/react), Lucide React, CSS thuần và font Inter (300–600): video nền toàn khung nhìn (80% căn giữa trên mobile, 100% trên desktop 768px+), thanh điều hướng cố định kèm logo SVG hai hình chữ nhật bo góc xoay -35deg, nút Menu viên thuốc đen với icon Plus, cặp nhãn Advanced Bionics / Cognitive AI, cụm Adaptive Systems 4 chấm, tiêu đề hai dòng One Card, Zero / Limits. Worldwide. trên nền gradient trắng, dải telemetry đồng bộ Neuromorphic / AGI / Cybernetics và hộp thoại tương tác See Features & How It Works.",
        "tags": [
          "Digital Banking Card",
          "React 19 + Motion",
          "Minimal Black & White"
        ]
      },
      "en": {
        "name": "NeuralKinetics",
        "desc": "A minimal black-and-white (#ffffff / #000000) global digital banking card and adaptive bionics hero built with React 19, Vite 6, Framer Motion (motion/react), Lucide React, plain CSS and Google Font Inter (300–600): a full-viewport background video (80% centered on mobile, 100% on desktop 768px+), fixed top navbar with a custom -35deg dual-rectangle SVG logo, black Menu pill with Plus icon, Advanced Bionics / Cognitive AI tags pill, 4-dot Adaptive Systems HUD, two-line One Card, Zero / Limits. Worldwide. typography over a white fade-up gradient, live Neuromorphic / AGI / Cybernetics telemetry and interactive See Features & How It Works modals.",
        "tags": [
          "Digital Banking Card",
          "React 19 + Motion",
          "Minimal Black & White"
        ]
      },
      "zh": {
        "name": "NeuralKinetics",
        "desc": "基于 React 19、Vite 6、Framer Motion（motion/react）、Lucide React、纯 CSS 与 Inter（300–600）字体构建的极简黑白（#ffffff / #000000）全球数字银行卡与自适应仿生首屏：配备全屏背景视频（移动端 80% 居中、桌面端 768px+ 100% 铺满）、带 -35deg 双圆角矩形 SVG 标志的固定顶栏、黑色 Menu 胶囊按钮、Advanced Bionics / Cognitive AI 标签胶囊、四点矩阵 Adaptive Systems 面板、白色渐变底栏上的双行 One Card, Zero / Limits. Worldwide. 标题、Neuromorphic / AGI / Cybernetics 实时遥测条及 See Features 与 How It Works 交互弹窗。",
        "tags": [
          "数字银行卡",
          "React 19 + Motion",
          "极简黑白风"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 19 + TypeScript + Vite 6 + Framer Motion + Plain CSS (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "14 file · 135.8 KB ZIP"
        ],
        [
          "Tương tác",
          "Chuyển động motion/react [0.16,1,0.3,1] · Menu & Adaptive HUD · 2 Modal + Telemetry"
        ]
      ],
      "en": [
        [
          "Format",
          "React 19 + TypeScript + Vite 6 + Framer Motion + Plain CSS (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "14 files · 135.8 KB ZIP"
        ],
        [
          "Interaction",
          "motion/react [0.16,1,0.3,1] choreography · Menu & Adaptive HUD · 2 Modals + Telemetry"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 19 + TypeScript + Vite 6 + Framer Motion + 纯 CSS（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "14 个文件 · 135.8 KB ZIP"
        ],
        [
          "交互",
          "motion/react [0.16,1,0.3,1] 动效 · Menu 与自适应面板 · 双弹窗 + 实时遥测"
        ]
      ]
    }
  },
  t76: {
    "slug": "sellix",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Sellix",
        "desc": "Hero tài chính xuyên biên giới (Cross-border finance) một file HTML độc lập trên nền đen #000000: hai thẻ video địa cầu ma trận điểm tím xoay giữa bầu trời sao tự động cross-fade 0.9s mượt mà tại điểm lặp 10s, hệ quy chiếu pixel tham chiếu 1280×800 co giãn tỷ lệ --u, tiêu đề Plus Jakarta Sans 500 hai dòng che mặt nạ (lineRise), cặp nút pill trắng & kính mờ, menu di động góc trên phải và chuỗi hoạt ảnh vào trang tự tháo gỡ sau 1.67s.",
        "tags": [
          "Cross-border Finance",
          "Dual-Video Crossfade",
          "Standalone HTML"
        ]
      },
      "en": {
        "name": "Sellix",
        "desc": "A standalone single-file cross-border finance hero on pure black #000000: two stacked violet dot-matrix Earth videos seamlessly cross-fading over 0.9s at the 10s loop point, a 1280×800 reference-pixel --u proportional scaling system, a two-line masked Plus Jakarta Sans 500 headline (lineRise), paired white and frosted-glass CTA pills, a top-right mobile menu panel and a self-detaching 1.67s entrance sequence.",
        "tags": [
          "Cross-border Finance",
          "Dual-Video Crossfade",
          "Standalone HTML"
        ]
      },
      "zh": {
        "name": "Sellix",
        "desc": "纯黑 #000000 单文件跨境金融（Cross-border finance）全屏首屏模板：双层紫色点阵地球星空视频在 10 秒循环点自动进行 0.9 秒无缝交叉淡入淡出，采用 1280×800 参考像素 --u 比例缩放系统、Plus Jakarta Sans 500 双行遮罩上浮主标题（lineRise）、纯白与磨砂玻璃双胶囊按钮、右上角移动端磨砂菜单及 1.67 秒完成后自动卸载的入场动效。",
        "tags": [
          "跨境金融",
          "双视频无缝循环",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "1 file index.html độc lập (HTML5 + CSS --u + 3 khối JS inline)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "4 file · 11.5 KB ZIP"
        ],
        [
          "Tương tác",
          "Cross-fade 2 video 0.9s · chuỗi entrance 1.67s tự tháo gỡ · menu <=1160px"
        ]
      ],
      "en": [
        [
          "Format",
          "Single standalone index.html (HTML5 + CSS --u + 3 inline JS blocks)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "4 files · 11.5 KB ZIP"
        ],
        [
          "Interaction",
          "0.9s dual-video loop crossfade · self-detaching 1.67s entrance · <=1160px menu"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件独立 index.html（HTML5 + CSS --u + 3 段内联 JS）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "4 个文件 · 11.5 KB ZIP"
        ],
        [
          "交互",
          "0.9s 双视频循环渐变 · 1.67s 自动清理入场动效 · <=1160px 移动菜单"
        ]
      ]
    }
  },
  t75: {
    "slug": "camper",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Camper",
        "desc": "Hero trại qua đêm mùa đông dưới ánh trăng một file HTML độc lập: sân khấu video lặp 1280×960 tự co giãn tỷ lệ --u qua 3 chế độ JS (exact, tablet, compact), tiêu đề serif Gelasio 700 hai tầng Overnight / Camp, hệ chữ Outfit trắng, gạch chân mục đang chọn #7e80d7, nút Sign up viền vuông, CTA Explore màu cam #ec4f30, ngăn kéo mờ bên phải trên tablet/mobile và chuỗi hoạt ảnh vào trang bằng Web Animations API.",
        "tags": [
          "Overnight Camp",
          "3-Mode Stage --u",
          "Standalone HTML"
        ]
      },
      "en": {
        "name": "Camper",
        "desc": "A standalone single-file overnight camp hero section: a 1280×960 moonlit winter camp video stage scaled proportionally via --u across three JS layout modes (exact, tablet, compact), stacked Gelasio 700 Overnight / Camp serif typography, white Outfit UI, a #7e80d7 active nav underline, square-bordered Sign up button, #ec4f30 orange Explore CTA, frosted right drawer on tablet/mobile and a one-shot Web Animations API entrance.",
        "tags": [
          "Overnight Camp",
          "3-Mode Stage --u",
          "Standalone HTML"
        ]
      },
      "zh": {
        "name": "Camper",
        "desc": "单文件月夜冬季露营全屏首屏模板：基于 JS 三模式（exact、tablet、compact）与 --u 比例缩放的 1280×960 篝火雪山木屋循环视频舞台，搭配 Gelasio 700 双行衬线标题 Overnight / Camp、白色 Outfit 界面、#7e80d7 激活导航下划线、直角边框 Sign up 按钮、#ec4f30 橙色 Explore 按钮、平板/移动端右侧磨砂抽屉及 Web Animations API 入场动效。",
        "tags": [
          "过夜露营",
          "三模式比例缩放",
          "单文件 HTML"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "1 file index.html độc lập (HTML5 + CSS --u + Vanilla JS WAAPI)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "4 file · 11.0 KB ZIP"
        ],
        [
          "Tương tác",
          "3 chế độ exact/tablet/compact · ngăn kéo mờ · WAAPI entrance"
        ]
      ],
      "en": [
        [
          "Format",
          "Single standalone index.html (HTML5 + CSS --u + Vanilla JS WAAPI)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "4 files · 11.0 KB ZIP"
        ],
        [
          "Interaction",
          "3-mode exact/tablet/compact engine · frosted drawer · WAAPI entrance"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件独立 index.html（HTML5 + CSS --u + 原生 JS WAAPI）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "4 个文件 · 11.0 KB ZIP"
        ],
        [
          "交互",
          "exact/tablet/compact 三模式引擎 · 右侧磨砂抽屉 · WAAPI 入场"
        ]
      ]
    }
  },
  t74: {
    "slug": "viktor",
    "cat": "portfolio",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Viktor.",
        "desc": "Hero portfolio sáng tạo toàn màn hình dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và font Figtree: ba video nền lặp xếp chồng chuyển cảnh crossfade 1200ms kèm nạp trước blob URL, thanh điều hướng đánh số 01–04 với gạch chân trượt từ phải, đồng hồ 24h CUP trực tiếp, chấm trạng thái phát sáng hồng #F598F2 / trắng theo cảnh, chữ Viktor. khổng lồ 200px và nút start a project điền màu hồng từ dưới lên.",
        "tags": [
          "Creative Portfolio",
          "3-Video Crossfade",
          "React + Tailwind v4"
        ]
      },
      "en": {
        "name": "Viktor.",
        "desc": "A full-screen creative portfolio hero section built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and Google Font Figtree: three stacked looping background videos with 1200ms crossfade switching and blob URL preloading, an indexed 01–04 navbar with right-origin scaleX underlines, a live 24-hour CUP clock, a scene-synced #F598F2 pink/white pulsing availability badge, 200px Viktor. typography and a bottom-fill start a project button.",
        "tags": [
          "Creative Portfolio",
          "3-Video Crossfade",
          "React + Tailwind v4"
        ]
      },
      "zh": {
        "name": "Viktor.",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 Figtree 字体构建的全屏创意作品集首屏：三段全屏循环视频叠加支持 1200ms 交叉淡入淡出切换与 Blob URL 预加载，配备 01–04 编号导航与右侧滑入下划线、实时 24 小时 CUP 时钟、随场景切换 #F598F2 粉色/白色光晕的脉冲状态圆点、200px Viktor. 巨幅标题与自下而上填充粉色的 start a project 按钮。",
        "tags": [
          "创意作品集",
          "三视频交叉渐变",
          "React + Tailwind v4"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Figtree (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "16 file · 67.1 KB ZIP"
        ],
        [
          "Tương tác",
          "Chuyển 3 cảnh video 1200ms · đồng hồ CUP 24h · menu Grid 0fr/1fr · nút fill #F598F2"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Figtree (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "16 files · 67.1 KB ZIP"
        ],
        [
          "Interaction",
          "3-video 1200ms crossfade · live 24h CUP clock · 0fr/1fr Grid menu · #F598F2 fill CTA"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Figtree（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "16 个文件 · 67.1 KB ZIP"
        ],
        [
          "交互",
          "三视频 1200ms 交叉切换 · 24h 实时时钟 · 0fr/1fr 移动菜单 · #F598F2 填充按钮"
        ]
      ]
    }
  },
  t73: {
    "slug": "cinematic",
    "cat": "entertainment",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Cinematic",
        "desc": "Hero phim ảnh & streaming toàn màn hình dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4 và Lucide React: nền video lặp tự động cố định ở z-index 0 kèm lớp phủ làm mờ đáy backdrop-blur-xl dùng mặt nạ tuyến tính (linear-gradient to top 0%–45%, không phủ tối màu), hệ nút kính lỏng .liquid-glass với viền sáng 1.4px mask-composite, hoạt ảnh .animate-blur-fade-up phân tầng 0ms–900ms, menu thả xuống di động và bộ nút Previous / Next chuyển tác phẩm.",
        "tags": [
          "Phim & Streaming",
          "Liquid Glass",
          "React + Tailwind v4"
        ]
      },
      "en": {
        "name": "Cinematic",
        "desc": "A full-viewport movie and streaming hero section built with React 18, TypeScript, Vite 6, Tailwind CSS v4 and Lucide React: a fixed looping video background at z-index 0 paired with a bottom-masked backdrop-blur-xl overlay (linear-gradient to top 0%–45%, no dark gradient), .liquid-glass buttons with a 1.4px mask-composite glowing stroke, staggered 0ms–900ms .animate-blur-fade-up reveals, a mobile dropdown and interactive Previous / Next showcase switching.",
        "tags": [
          "Movie & Streaming",
          "Liquid Glass",
          "React + Tailwind v4"
        ]
      },
      "zh": {
        "name": "Cinematic",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4 与 Lucide React 构建的全屏电影流媒体首屏：z-index 0 固定全屏循环视频搭配底部 0%–45% 线性遮罩的 backdrop-blur-xl 模糊层（无暗化渐变），配备带 1.4px mask-composite 发光描边的 .liquid-glass 液态玻璃按钮、0ms–900ms 阶梯式 .animate-blur-fade-up 模糊上浮动画、移动端下拉菜单与 Previous / Next 剧集切换。",
        "tags": [
          "影视流媒体",
          "液态玻璃",
          "React + Tailwind v4"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "15 file · 83.7 KB ZIP"
        ],
        [
          "Tương tác",
          "Nút .liquid-glass · blurFadeUp 0ms–900ms · Previous/Next · menu di động <lg"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "15 files · 83.7 KB ZIP"
        ],
        [
          "Interaction",
          ".liquid-glass pills · 0ms–900ms blurFadeUp · Previous/Next · mobile menu <lg"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide React（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "15 个文件 · 83.7 KB ZIP"
        ],
        [
          "交互",
          ".liquid-glass 液态玻璃 · 0ms–900ms blurFadeUp · Previous/Next · <lg 移动菜单"
        ]
      ]
    }
  },
  t72: {
    "slug": "designpro",
    "cat": "education",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "DesignPro",
        "desc": "Hero toàn màn hình cho nền tảng đào tạo thiết kế sản phẩm dựng bằng React 18, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion và Lucide React: nền video lặp tự động trên nền đen #000000, logo tròn viền trắng 2px kèm thanh điều hướng viên thuốc (border-gray-700), khối giới thiệu 2 cột (8000+ Talented Designers Launched !), tiêu đề lớn Inter (text-5xl tới xl:text-9xl, leading-[0.85]) kết hợp component ShinyText quét dải sáng #64CEFB → #ffffff góc 100° chu kỳ 3 giây và hộp thoại đăng ký khóa học.",
        "tags": [
          "Đào tạo Thiết kế",
          "ShinyText + Framer Motion",
          "React + Tailwind v4"
        ]
      },
      "en": {
        "name": "DesignPro",
        "desc": "A full-screen hero section for a product design education platform built with React 18, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion and Lucide React: a looping full-bleed video background on #000000, a 2px white circular brand mark and rounded pill navbar (border-gray-700), a two-column mission & 8000+ alumni sub-header, an oversized Inter headline (text-5xl to xl:text-9xl, leading-[0.85]) with a continuous 3s 100° ShinyText sweep (#64CEFB to #ffffff) and an interactive enrollment dialog.",
        "tags": [
          "Design Education",
          "ShinyText + Framer Motion",
          "React + Tailwind v4"
        ]
      },
      "zh": {
        "name": "DesignPro",
        "desc": "基于 React 18、TypeScript、Vite 6、Tailwind CSS v4、Framer Motion 与 Lucide React 构建的产品设计教育平台全屏首屏：纯黑 #000000 背景搭配全屏自动循环视频、2px 白色双环标志与胶囊导航栏（border-gray-700）、双列使命与 8000+ 学员数据副标、配备 3 秒 100° 连续左向右流光渐变组件 ShinyText（#64CEFB 至 #ffffff）的超大号 Inter 主标题及报名弹窗。",
        "tags": [
          "设计教育平台",
          "ShinyText + Framer Motion",
          "React + Tailwind v4"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion + Lucide React (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "16 file · 127.8 KB ZIP"
        ],
        [
          "Tương tác",
          "ShinyText 100° 3s liên tục · hộp thoại đăng ký khóa học · menu di động <lg"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion + Lucide React (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "16 files · 127.8 KB ZIP"
        ],
        [
          "Interaction",
          "Continuous 3s 100° ShinyText sweep · enrollment modal · mobile menu <lg"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + Framer Motion + Lucide React（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "16 个文件 · 127.8 KB ZIP"
        ],
        [
          "交互",
          "3 秒 100° ShinyText 流光渐变 · 课程报名弹窗 · <lg 移动菜单"
        ]
      ]
    }
  },
  t71: {
    "slug": "prmpt",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "prmpt",
        "desc": "Landing page thời trang lưu trữ (archive fashion) toàn màn hình điều khiển theo cuộn dựng bằng React 19, TypeScript, Vite 6, Tailwind CSS v4, GSAP 3.15 ScrollTrigger và Motion 12: giai đoạn Hero với hai video chân dung đối xứng tua theo tọa độ chuột ngang (kèm vùng đệm ±50px ở tâm), con trỏ tùy chỉnh cùng chữ mix-blend-mode: exclusion, tấm nền đen trượt lên mở lưới 10 ảnh sản phẩm rải rác co giãn theo khung nhìn và màn kết trắng với nút view.",
        "tags": [
          "Thời trang Archive",
          "GSAP ScrollTrigger",
          "React 19 + Tailwind v4"
        ]
      },
      "en": {
        "name": "prmpt",
        "desc": "A full-screen scroll-driven fashion archive landing page built with React 19, TypeScript, Vite 6, Tailwind CSS v4, GSAP 3.15 ScrollTrigger and Motion 12: a dual-video Hero phase scrubbed horizontally by cursor position (with a ±50px center dead zone), exclusion-blended SVG wordmark, custom cursor and randomized symbol badge, a sliding black gallery panel with 10 deterministic scattered product cards scaling on enter/exit, and a white outro overlay with a view CTA.",
        "tags": [
          "Fashion Archive",
          "GSAP ScrollTrigger",
          "React 19 + Tailwind v4"
        ]
      },
      "zh": {
        "name": "prmpt",
        "desc": "基于 React 19、TypeScript、Vite 6、Tailwind CSS v4、GSAP 3.15 ScrollTrigger 与 Motion 12 构建的全屏滚动驱动先锋时装档案着陆页：首屏搭载随鼠标水平位置双向拖拽的双人物视频（含中心 ±50px 缓冲死区）、exclusion 差值混合 SVG 标志、自定义光标与随机符号徽章，向下滚动升起黑色画廊面板呈现 10 张交错进出缩放单品卡片，并以白色谢幕遮罩与 view 按钮收尾。",
        "tags": [
          "时装档案",
          "GSAP ScrollTrigger",
          "React 19 + Tailwind v4"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + GSAP 3.15 + Motion 12 (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "15 file · 198.0 KB ZIP"
        ],
        [
          "Tương tác",
          "Tua 2 video theo chuột X (±50px dead zone) · lưới 10 ảnh GSAP ScrollTrigger · màn kết outro"
        ]
      ],
      "en": [
        [
          "Format",
          "React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + GSAP 3.15 + Motion 12 (includes built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "15 files · 198.0 KB ZIP"
        ],
        [
          "Interaction",
          "Dual-video X-axis cursor scrub (±50px dead zone) · 10-card GSAP gallery · outro reveal"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + GSAP 3.15 + Motion 12（含 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "15 个文件 · 198.0 KB ZIP"
        ],
        [
          "交互",
          "双视频鼠标横向拖拽（±50px 死区）· 10 卡 GSAP 滚动缩放画廊 · 谢幕转场"
        ]
      ]
    }
  },
  t70: {
    "slug": "halden",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Halden",
        "desc": "Hero thương hiệu du lịch thám hiểm tự chứa trong một file HTML duy nhất (CSS + JS thuần, không bước build): thanh điều hướng 76px với hộp thả xuống kính mờ biến hình kích thước mượt (Discover 664×358, Journeys 446×308, Regions 232×218), lưới ảnh thám hiểm tự đổi khi di chuột, cảnh bình minh băng giá toàn màn hình và ngăn kéo điều hướng di động.",
        "tags": [
          "Du lịch thám hiểm",
          "Morphing Dropdown",
          "HTML / CSS / JS thuần"
        ]
      },
      "en": {
        "name": "Halden",
        "desc": "A standalone single-file expedition travel hero (vanilla HTML, CSS and JS, no build step): a 76px top bar with a dimension-morphing glassmorphic dropdown (Discover 664×358, Journeys 446×308, Regions 232×218), hover-swapping photography previews, a full-bleed glacial sunrise backdrop and a responsive mobile drawer.",
        "tags": [
          "Expedition Travel",
          "Morphing Dropdown",
          "Vanilla HTML / CSS / JS"
        ]
      },
      "zh": {
        "name": "Halden",
        "desc": "单文件自包含探险旅行品牌首屏（原生 HTML、CSS 与 JS，无需构建）：配备 76px 顶栏与尺寸平滑变形毛玻璃下拉菜单（Discover 664×358、Journeys 446×308、Regions 232×218）、悬停切换探险摄影预览、满版冰川日出主视觉及响应式移动抽屉菜单。",
        "tags": [
          "探险旅行",
          "变形下拉菜单",
          "原生 HTML / CSS / JS"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "Một file index.html tự chứa (HTML + CSS + JS thuần, không cần build)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "4 file · 13.7 KB ZIP"
        ],
        [
          "Tương tác",
          "Hộp thả xuống biến hình 3 khung · đổi ảnh khi hover · ngăn kéo mobile <=860px"
        ]
      ],
      "en": [
        [
          "Format",
          "Single self-contained index.html (inline CSS + JS, no build step)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "4 files · 13.7 KB ZIP"
        ],
        [
          "Interaction",
          "3-panel morphing dropdown · hover photo swap · mobile sheet <=860px"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件自包含 index.html（内联 CSS + JS，无需构建）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "4 个文件 · 13.7 KB ZIP"
        ],
        [
          "交互",
          "三面板变形下拉框 · 悬停换图 · <=860px 移动抽屉"
        ]
      ]
    }
  },
  t69: {
    "slug": "vectrus-energy",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Vectrus Energy",
        "desc": "Landing page điện ảnh một trang điều khiển video theo vị trí cuộn (500vh sticky scene) dựng bằng React 18, TypeScript, Vite, Tailwind CSS và MP4Box WebCodecs: giải mã khung hình vào bộ nhớ đệm LRU 24 ImageBitmap trên canvas 1920×1080 kèm nội suy LERP mượt, 3 phân cảnh chữ tuần tự (Helvetica Neue ME), thanh điều hướng tự đảo màu tại p > 0.55 và menu di động toàn màn hình.",
        "tags": [
          "WebCodecs + MP4Box",
          "Scroll-Tied Video",
          "React + Vite"
        ]
      },
      "en": {
        "name": "Vectrus Energy",
        "desc": "A standalone scroll-tied video landing page (500vh sticky scene) built with React 18, TypeScript, Vite, Tailwind CSS and MP4Box WebCodecs: frame-bank decoding into a 24-slot ImageBitmap LRU cache painted onto a 1920×1080 canvas with exponential LERP scrubbing, three sequential Helvetica Neue ME text sections, a p > 0.55 adaptive navbar and a full-screen mobile menu.",
        "tags": [
          "WebCodecs + MP4Box",
          "Scroll-Tied Video",
          "React + Vite"
        ]
      },
      "zh": {
        "name": "Vectrus Energy",
        "desc": "基于 React 18、TypeScript、Vite、Tailwind CSS 与 MP4Box WebCodecs 构建的滚动驱动视频单页（500vh 粘性视口）：将视频帧解码至 24 槽位 ImageBitmap LRU 缓存并配合指数 LERP 平滑绘制到 1920×1080 画布，包含三段顺序渐隐 Helvetica Neue ME 文案、p > 0.55 自动反色导航栏及全屏移动端菜单。",
        "tags": [
          "WebCodecs + MP4Box",
          "滚动驱动视频",
          "React + Vite"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite + Tailwind CSS + mp4box + lucide-react (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "19 file · 132.5 KB ZIP"
        ],
        [
          "Cơ chế cuộn",
          "500vh sticky track · WebCodecs + MP4Box frame bank · LERP_TAU = 8"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite + Tailwind CSS + mp4box + lucide-react (with built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "19 files · 132.5 KB ZIP"
        ],
        [
          "Scroll engine",
          "500vh sticky track · WebCodecs + MP4Box frame bank · LERP_TAU = 8"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite + Tailwind CSS + mp4box + lucide-react（附 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "19 个文件 · 132.5 KB ZIP"
        ],
        [
          "滚动引擎",
          "500vh 粘性轨道 · WebCodecs + MP4Box 帧缓存 · LERP_TAU = 8"
        ]
      ]
    }
  },
  t68: {
    "slug": "toonhub",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "TOONHUB",
        "desc": "Hero trưng bày mô hình nhân vật 3D toàn màn hình dựng bằng React 18, TypeScript, Vite, Tailwind CSS và lucide-react: vòng xoay 4 vị trí có độ sâu trường ảnh (center, left, right, back), nền đổi màu đồng bộ 650ms (#F4845F, #6BBF7A, #E882B4, #6EB5FF), chữ nền khổng lồ 3D SHAPE (Anton) và lớp phủ hạt phim SVG.",
        "tags": [
          "React + Vite",
          "3D Figurine",
          "Depth Carousel"
        ]
      },
      "en": {
        "name": "TOONHUB",
        "desc": "A full-viewport 3D character figurine carousel hero built with React 18, TypeScript, Vite, Tailwind CSS and lucide-react: four-role depth-of-field staging (center, left, right, back), synchronized 650ms palette transitions (#F4845F, #6BBF7A, #E882B4, #6EB5FF), giant Anton 3D SHAPE backdrop and SVG fractal-noise grain.",
        "tags": [
          "React + Vite",
          "3D Figurine",
          "Depth Carousel"
        ]
      },
      "zh": {
        "name": "TOONHUB",
        "desc": "基于 React 18、TypeScript、Vite、Tailwind CSS 与 lucide-react 构建的全屏 3D 潮玩手办轮播首屏：四位置景深舞台（center、left、right、back）、650ms 同步背景色切换（#F4845F、#6BBF7A、#E882B4、#6EB5FF）、Anton 巨型 3D SHAPE 背景字与 SVG 颗粒遮罩。",
        "tags": [
          "React + Vite",
          "3D 手办",
          "景深轮播"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 + TypeScript + Vite + Tailwind CSS + lucide-react (kèm built/)"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "17 file · 87.8 KB ZIP"
        ],
        [
          "Chuyển động",
          "Xoay 4 vị trí (center/left/right/back) · 650ms cubic-bezier(0.4,0,0.2,1)"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 + TypeScript + Vite + Tailwind CSS + lucide-react (with built/)"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "17 files · 87.8 KB ZIP"
        ],
        [
          "Motion",
          "4-role depth carousel · 650ms cubic-bezier(0.4,0,0.2,1)"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 + TypeScript + Vite + Tailwind CSS + lucide-react（附 built/）"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "17 个文件 · 87.8 KB ZIP"
        ],
        [
          "动态",
          "四位置景深轮播 · 650ms cubic-bezier(0.4,0,0.2,1)"
        ]
      ]
    }
  },
  t67: {
    "slug": "nexlayer",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "NexLayer",
        "desc": "Landing page hạ tầng AI tối màu theo lưới tham chiếu 1487×1058: biểu tượng tia chớp SVG chuyển sắc kim loại, chữ Manrope sắc nét, video cổng ánh sáng toàn khung nhìn kèm lớp mờ đáy/cạnh, cặp CTA pill trắng và dải 4 logo đối tác. Một file HTML tự chứa kèm menu kính mờ trên di động.",
        "tags": [
          "HTML tự chứa",
          "AI Infrastructure",
          "Looping Video"
        ]
      },
      "en": {
        "name": "NexLayer",
        "desc": "A dark cinematic AI-infrastructure landing page locked to a 1487×1058 reference grid: metallic angular S-bolt SVG mark, Manrope typography, full-bleed portal video with measured bottom and letterbox fades, white pill CTAs and a four-mark partner strip. Self-contained single HTML with a frosted mobile menu.",
        "tags": [
          "Single HTML",
          "AI Infrastructure",
          "Looping Video"
        ]
      },
      "zh": {
        "name": "NexLayer",
        "desc": "基于 1487×1058 参考画布构建的深色电影感 AI 基础设施着陆页：金属渐变闪电 S 标志、Manrope 字体排印、带底部与两侧渐变的满版光门循环视频、白色胶囊按钮及四枚合作伙伴标志。单文件自包含 HTML，配备移动端毛玻璃菜单。",
        "tags": [
          "单文件HTML",
          "AI 基础设施",
          "循环视频"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "1 file HTML tự chứa · CSS/JS nội tuyến · không cần build"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "4 file · 12.2 KB ZIP"
        ],
        [
          "Hệ tọa độ",
          "Khung 1487×1058 (--u / --h) + bố cục dọc portrait (--m)"
        ]
      ],
      "en": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "4 files · 12.2 KB ZIP"
        ],
        [
          "Grid",
          "1487×1058 (--u / --h) desktop + portrait flow (--m)"
        ]
      ],
      "zh": [
        [
          "格式",
          "单文件 HTML · 内联 CSS/JS · 无需构建"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "4 个文件 · 12.2 KB ZIP"
        ],
        [
          "网格系统",
          "1487×1058 (--u / --h) 桌面端 + 竖屏流式布局 (--m)"
        ]
      ]
    }
  },
  t66: {
    "slug": "aethera",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Aethera",
        "desc": "Hero điện ảnh một trang với chữ Instrument Serif + Inter, hiệu ứng fade-rise tuần tự, nền video lặp mượt bằng requestAnimationFrame (fade-in/fade-out 0.5s, nghỉ 100ms khi ended), lớp phủ chuyển sắc trắng và hộp thoại đăng ký kính mờ. Dựng bằng React + Vite + Tailwind CSS + TypeScript kèm bản dựng sẵn trong built/.",
        "tags": [
          "React + TypeScript",
          "Looping Video Hero",
          "Instrument Serif"
        ]
      },
      "en": {
        "name": "Aethera",
        "desc": "A single-page cinematic hero pairing Instrument Serif and Inter typography, staggered fade-rise animations, a custom requestAnimationFrame fade-in/fade-out video loop (0.5s fades, 100ms reset on ended), white gradient overlays and a glassmorphic inquiry modal. Built with React + Vite + Tailwind CSS + TypeScript with a prebuilt snapshot in built/.",
        "tags": [
          "React + TypeScript",
          "Looping Video Hero",
          "Instrument Serif"
        ]
      },
      "zh": {
        "name": "Aethera",
        "desc": "单页电影感首屏模板，采用 Instrument Serif 与 Inter 字体排印、阶梯式 fade-rise 动效、基于 requestAnimationFrame 的自定义淡入淡出循环视频（0.5 秒过渡、播放结束 100 毫秒重置）、白色渐变遮罩与毛玻璃咨询弹窗。基于 React + Vite + Tailwind CSS + TypeScript 构建，附带 built/ 预构建静态文件。",
        "tags": [
          "React + TypeScript",
          "循环视频首屏",
          "Instrument Serif"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Định dạng",
          "React 18 · Vite · Tailwind CSS · TypeScript"
        ],
        [
          "Phiên bản",
          "1.0.0"
        ],
        [
          "Gói tải",
          "19 file · nguồn + built/ · 89 KB ZIP"
        ],
        [
          "Hiệu ứng",
          "Loop video fade 0.5s · fade-rise · modal kính mờ"
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 · Vite · Tailwind CSS · TypeScript"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Package",
          "19 files · source + built/ · 89 KB ZIP"
        ],
        [
          "Motion",
          "0.5s fade video loop · fade-rise · glass modal"
        ]
      ],
      "zh": [
        [
          "格式",
          "React 18 · Vite · Tailwind CSS · TypeScript"
        ],
        [
          "版本",
          "1.0.0"
        ],
        [
          "下载包",
          "19 个文件 · 源码 + built/ · 89 KB ZIP"
        ],
        [
          "动效",
          "0.5秒淡入淡出视频循环 · fade-rise · 毛玻璃弹窗"
        ]
      ]
    }
  },
  t65: {
    "slug": "cyber-ronin",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Cyber Ronin",
        "desc": "Hero cyberpunk cam/kem với spotlight theo chuột hoặc cảm ứng để hé lộ cảnh thay thế, chữ xuất hiện tuần tự, thẻ sản phẩm kính mờ và thông số. Một HTML tự chứa; ảnh/font tải ngoài. Reserve Now và các nút icon là giao diện demo.",
        "tags": [
          "HTML tự chứa",
          "Spotlight Reveal",
          "Cyberpunk"
        ]
      },
      "en": {
        "name": "Cyber Ronin",
        "desc": "An orange-and-cream cyberpunk hero with mouse/touch spotlight revealing an alternate scene, staggered type, glass product card and specs. One self-contained HTML; remote images/fonts. Reserve Now and icon controls are presentation-only.",
        "tags": [
          "Single HTML",
          "Spotlight Reveal",
          "Cyberpunk"
        ]
      },
      "zh": {
        "name": "Cyber Ronin",
        "desc": "橙色与奶油色赛博朋克首屏，鼠标/触摸聚光灯揭示另一场景，搭配逐词动画、玻璃产品卡及参数。单个HTML；图片与字体从外部加载。Reserve Now和图标按钮仅作展示。",
        "tags": [
          "单文件HTML",
          "聚光灯揭示",
          "赛博朋克"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "Hero cyberpunk cam/kem với spotlight theo chuột hoặc cảm ứng để hé lộ cảnh thay thế, chữ xuất hiện tuần tự, thẻ sản phẩm kính mờ và thông số. Một HTML tự chứa; ảnh/font tải ngoài. Reserve Now và các nút icon là giao diện demo."
        ]
      ],
      "en": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "An orange-and-cream cyberpunk hero with mouse/touch spotlight revealing an alternate scene, staggered type, glass product card and specs. One self-contained HTML; remote images/fonts. Reserve Now and icon controls are presentation-only."
        ]
      ],
      "zh": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "橙色与奶油色赛博朋克首屏，鼠标/触摸聚光灯揭示另一场景，搭配逐词动画、玻璃产品卡及参数。单个HTML；图片与字体从外部加载。Reserve Now和图标按钮仅作展示。"
        ]
      ]
    }
  },
  t64: {
    "slug": "veyra",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "VEYRA",
        "desc": "Design study xe điện tương tác theo release v1.0.0 của Amir Mušić: video mở nắp capo/reveal pin, hai cutaway, năm màu sơn và ba kiểu bánh. React/TypeScript/Vite, nguồn MIT và 18 media gốc kèm built/. Giữ các hạn chế focus và chạm chú thích của bản gốc.",
        "tags": [
          "React + TypeScript",
          "Video Hotspots",
          "MIT Source"
        ]
      },
      "en": {
        "name": "VEYRA",
        "desc": "Amir Mušić’s v1.0.0 electric-vehicle design study: hood/battery hover films, two cutaways, five paints and three wheels. React/TypeScript/Vite, MIT source, 18 original media files and built/ output. Preserves upstream focus and phone annotation limits.",
        "tags": [
          "React + TypeScript",
          "Video Hotspots",
          "MIT Source"
        ]
      },
      "zh": {
        "name": "VEYRA",
        "desc": "Amir Mušić 的v1.0.0电动车交互设计研究：引擎盖/电池悬停视频、两个剖视图、五种车色与三款轮毂。React/TypeScript/Vite，MIT源码、18个原始媒体及built/版本。保留原版焦点及手机注释点击限制。",
        "tags": [
          "React + TypeScript",
          "视频热点",
          "MIT源码"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Format",
          "React 18 · TypeScript · Vite · pnpm 10.15.1"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "18 bundled original media · Google Font"
        ],
        [
          "Scope",
          "Design study xe điện tương tác theo release v1.0.0 của Amir Mušić: video mở nắp capo/reveal pin, hai cutaway, năm màu sơn và ba kiểu bánh. React/TypeScript/Vite, nguồn MIT và 18 media gốc kèm built/. Giữ các hạn chế focus và chạm chú thích của bản gốc."
        ]
      ],
      "en": [
        [
          "Format",
          "React 18 · TypeScript · Vite · pnpm 10.15.1"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "18 bundled original media · Google Font"
        ],
        [
          "Scope",
          "Amir Mušić’s v1.0.0 electric-vehicle design study: hood/battery hover films, two cutaways, five paints and three wheels. React/TypeScript/Vite, MIT source, 18 original media files and built/ output. Preserves upstream focus and phone annotation limits."
        ]
      ],
      "zh": [
        [
          "Format",
          "React 18 · TypeScript · Vite · pnpm 10.15.1"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "18 bundled original media · Google Font"
        ],
        [
          "Scope",
          "Amir Mušić 的v1.0.0电动车交互设计研究：引擎盖/电池悬停视频、两个剖视图、五种车色与三款轮毂。React/TypeScript/Vite，MIT源码、18个原始媒体及built/版本。保留原版焦点及手机注释点击限制。"
        ]
      ]
    }
  },
  t63: {
    "slug": "vertex-shops",
    "cat": "commerce",

    "version": "1.0.0",
    "video": true,
    "copy": {
      "vi": {
        "name": "Vertex Shops",
        "desc": "Hero SaaS nền tối với vòng 37 thẻ 3D chuyển động, bộ căn chữ theo font, nút sáng cyan và mô phỏng cửa hàng skincare phía trước. Một HTML tự chứa; ảnh/font cần mạng. CTA và cửa hàng là demo, chưa có checkout hay tạo shop.",
        "tags": [
          "HTML tự chứa",
          "Carousel 3D",
          "SaaS Hero"
        ]
      },
      "en": {
        "name": "Vertex Shops",
        "desc": "A dark SaaS hero with a rotating 37-card 3D ring, measured typography, cyan-foot buttons and foreground skincare storefront mock. One self-contained HTML; remote images/fonts. Demo CTAs/storefront, without checkout or shop onboarding.",
        "tags": [
          "Single HTML",
          "3D Carousel",
          "SaaS Hero"
        ]
      },
      "zh": {
        "name": "Vertex Shops",
        "desc": "深色 SaaS 首屏，含37张卡片的3D旋转环、字体测量排版、青色发光按钮及前景护肤店铺示意。单个HTML；图片与字体需联网。CTA与店铺仅为演示，不含结账或开店后台。",
        "tags": [
          "单文件HTML",
          "3D轮播",
          "SaaS首屏"
        ]
      }
    },
    "specs": {
      "vi": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "Hero SaaS nền tối với vòng 37 thẻ 3D chuyển động, bộ căn chữ theo font, nút sáng cyan và mô phỏng cửa hàng skincare phía trước. Một HTML tự chứa; ảnh/font cần mạng. CTA và cửa hàng là demo, chưa có checkout hay tạo shop."
        ]
      ],
      "en": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "A dark SaaS hero with a rotating 37-card 3D ring, measured typography, cyan-foot buttons and foreground skincare storefront mock. One self-contained HTML; remote images/fonts. Demo CTAs/storefront, without checkout or shop onboarding."
        ]
      ],
      "zh": [
        [
          "Format",
          "Single HTML · inline CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.0"
        ],
        [
          "Assets",
          "Remote images and fonts"
        ],
        [
          "Scope",
          "深色 SaaS 首屏，含37张卡片的3D旋转环、字体测量排版、青色发光按钮及前景护肤店铺示意。单个HTML；图片与字体需联网。CTA与店铺仅为演示，不含结账或开店后台。"
        ]
      ]
    }
  },

  t62: {
    slug: 'monoframe',
    cat: 'commerce',
    access: 'free',
    version: '1.0.0',
    video: true,
    specs: {
      vi: [
        ['Format', 'React 18 · TypeScript · Vite · Tailwind CSS'],
        ['Version', '1.0.0'],
        ['Assets', 'Bundled H.264 + remote media/fonts'],
        ['Scope', 'Hero creative agency toàn màn hình với video 3D tua theo chuyển động chuột ngang (SENSITIVITY = 0.8, hàng đợi onSeeked), nhãn giới thiệu A.R.I.A làm mờ, thông điệp gõ chữ useTypewriter kèm con trỏ nhấp nháy, nhóm 5 nút pill (kèm copy email hello@monoframe.co) và menu mobile. Kèm cả mã nguồn React và bản dựng sẵn built/.'],
      ],
      en: [
        ['Format', 'React 18 · TypeScript · Vite · Tailwind CSS'],
        ['Version', '1.0.0'],
        ['Assets', 'Bundled H.264 + remote media/fonts'],
        ['Scope', 'A full-screen creative agency hero with horizontal mouse-scrubbed 3D video (SENSITIVITY = 0.8 with queued onSeeked seeks), blurred A.R.I.A intro label, custom useTypewriter prompt with blinking cursor, 5 action pill buttons (including clipboard email copy for hello@monoframe.co) and mobile menu overlay. Includes editable React source and prebuilt built/ output.'],
      ],
      zh: [
        ['Format', 'React 18 · TypeScript · Vite · Tailwind CSS'],
        ['Version', '1.0.0'],
        ['Assets', 'Bundled H.264 + remote media/fonts'],
        ['Scope', '全屏创意机构首屏，支持随水平鼠标移动逐帧拖拽的 3D 视频背景（SENSITIVITY = 0.8，含 onSeeked 队列防抖）、A.R.I.A 模糊引导语、带闪烁光标的 useTypewriter 打字机文案、5 个胶囊操作按钮（含一键复制 hello@monoframe.co）及移动端全屏菜单。同时附带可编辑 React 源码与 built/ 预构建版本。'],
      ],
    },
    copy: {
      vi: {
        name: 'Monoframe',
        desc: 'Hero creative agency toàn màn hình dựng bằng React, TypeScript, Vite và Tailwind CSS: video nhân vật 3D tua mượt theo chuột ngang, dòng giới thiệu A.R.I.A làm mờ, hiệu ứng gõ chữ useTypewriter kèm con trỏ nhấp nháy và 5 nút pill tương tác (copy nhanh hello@monoframe.co). Gói ZIP kèm cả mã nguồn và bản dựng sẵn built/.',
        tags: ['React + TypeScript', 'Mouse-Scrub Video', 'Creative Agency'],
      },
      en: {
        name: 'Monoframe',
        desc: 'A full-screen creative agency hero built with React, TypeScript, Vite and Tailwind CSS featuring a horizontal mouse-scrubbed 3D character video, blurred A.R.I.A intro label, custom useTypewriter effect with blinking cursor, and 5 interactive action pills with one-click email copy. ZIP includes both editable source and prebuilt built/ files.',
        tags: ['React + TypeScript', 'Mouse-Scrub Video', 'Creative Agency'],
      },
      zh: {
        name: 'Monoframe',
        desc: '基于 React、TypeScript、Vite 与 Tailwind CSS 构建的全屏创意机构首屏：支持鼠标横向拖拽控制 3D 角色视频进度、A.R.I.A 模糊引导标签、带闪烁光标的 useTypewriter 打字机动效及 5 个交互胶囊按钮（含一键复制邮箱）。ZIP 内含可编辑源码与 built/ 预构建静态文件。',
        tags: ['React + TypeScript', '鼠标拖拽视频', '创意机构'],
      },
    },
  },
  t61: {
    slug: 'solaris-gate',
    cat: 'education',
    access: 'free',
    version: '1.0.0',
    video: true,
    specs: {
      vi: [
        ['Format', 'HTML/CSS/JS · no build'],
        ['Version', '1.0.0'],
        ['Assets', 'Remote media (CloudFront)'],
        ['Scope', 'Landing page cổng không gian 3D một khung nhìn với chuỗi preloader đếm 0–100%, logo thu về góc trái, cổng vòm 3D nghiêng theo chuột trên canvas 2D và hành trình chuyển qua Mars → Earth → Venus kèm bảng 4 thông số thiên văn. Một file HTML tự chứa; tài nguyên video/ảnh tải qua mạng, các liên kết header là demo.'],
      ],
      en: [
        ['Format', 'HTML/CSS/JS · no build'],
        ['Version', '1.0.0'],
        ['Assets', 'Remote media (CloudFront)'],
        ['Scope', 'A single-viewport 3D space portal landing experience featuring a 0–100% video preloader, docking SVG mark, pointer-tilted 3D rounded portal rendered on 2D canvas, and an interactive Mars → Earth → Venus travel chain with four planetary fact rows. Single self-contained HTML; media loads over the network and header links are demo placeholders.'],
      ],
      zh: [
        ['Format', 'HTML/CSS/JS · no build'],
        ['Version', '1.0.0'],
        ['Assets', 'Remote media (CloudFront)'],
        ['Scope', '单屏 3D 太空传送门着陆页，配备 0–100% 视频预加载、归位 SVG 标志、基于 2D Canvas 透视投影的鼠标倾斜 3D 圆角传送门，以及 Mars → Earth → Venus 星际切换与四行天文参数。单文件自包含 HTML；媒体素材需联网加载，顶部导航为演示入口。'],
      ],
    },
    copy: {
      vi: {
        name: 'Solaris Gate',
        desc: 'Trải nghiệm cổng không gian 3D một khung nhìn với preloader đếm 0–100%, cổng vòm 3D nghiêng theo chuột trên canvas, con trỏ quỹ đạo tùy chỉnh và hành trình du hành Mars → Earth → Venus kèm bảng thông số hành tinh. Một HTML tự chứa; tài nguyên video/ảnh tải qua mạng.',
        tags: ['Cổng không gian 3D', 'Canvas Portal', 'Hành trình hành tinh'],
      },
      en: {
        name: 'Solaris Gate',
        desc: 'A full-viewport 3D space portal experience with a 0–100% video preloader, pointer-tilted 3D canvas portal, custom orbital cursor, and interactive Mars → Earth → Venus planetary travel with four-row fact tables. Single self-contained HTML; remote media assets.',
        tags: ['3D Space Portal', 'Canvas Portal', 'Planetary Journey'],
      },
      zh: {
        name: 'Solaris Gate',
        desc: '全屏 3D 太空传送门互动体验，含 0–100% 视频预加载、随鼠标倾斜的 3D Canvas 传送门、自定义轨道光标及 Mars → Earth → Venus 星际穿越与行星参数表。单文件 HTML；远程媒体素材。',
        tags: ['3D 太空传送门', 'Canvas 透视', '星际探索'],
      },
    },
  },
  t60: {
  "slug": "jack-3d",
  "cat": "portfolio",
  "access": "free",
  "version": "1.0.0",
  "video": true,
  "copy": {
    "vi": {
      "name": "Jack — 3D Creator",
      "desc": "Portfolio 3D nền tối với chân dung magnetic, hai hàng GIF chuyển động theo cuộn, giới thiệu hiện từng ký tự, năm dịch vụ và ba project card xếp chồng. React + TypeScript, cần Node.js và build. Contact/Live Project mở hộp demo; chưa nối email hay website thật. Tài nguyên tải qua mạng; một GIF Celestia nguồn bị 404 có ô thay thế.",
      "tags": [
        "React + TypeScript",
        "Framer Motion",
        "3D Portfolio"
      ]
    },
    "en": {
      "name": "Jack — 3D Creator",
      "desc": "A dark 3D creator portfolio with a magnetic portrait, two scroll-driven GIF rows, character-reveal biography, five services and three stacking project cards. React + TypeScript; Node.js and a build required. Contact/Live Project open demo dialogs, with no real email or project destinations. Media requires internet; one unavailable Celestia GIF has a fallback tile.",
      "tags": [
        "React + TypeScript",
        "Framer Motion",
        "3D Portfolio"
      ]
    },
    "zh": {
      "name": "Jack — 3D Creator",
      "desc": "深色3D创作者作品集，包含磁吸人像、双行滚动GIF、逐字显现介绍、五项服务及三张叠放项目卡。React + TypeScript，需要Node.js和构建。Contact/Live Project仅打开演示弹窗，未连接真实邮箱或项目地址。素材需联网；一个Celestia GIF源返回404，显示替代状态。",
      "tags": [
        "React + TypeScript",
        "Framer Motion",
        "3D Portfolio"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Format",
        "React 18 · TypeScript · Vite"
      ],
      [
        "Version",
        "1.0.0"
      ],
      [
        "Dependencies",
        "Tailwind CSS · Framer Motion · Lucide"
      ],
      [
        "Setup",
        "Node.js · npm ci · npm run build"
      ],
      [
        "Scope",
        "Portfolio 3D nền tối với chân dung magnetic, hai hàng GIF chuyển động theo cuộn, giới thiệu hiện từng ký tự, năm dịch vụ và ba project card xếp chồng. React + TypeScript, cần Node.js và build. Contact/Live Project mở hộp demo; chưa nối email hay website thật. Tài nguyên tải qua mạng; một GIF Celestia nguồn bị 404 có ô thay thế."
      ]
    ],
    "en": [
      [
        "Format",
        "React 18 · TypeScript · Vite"
      ],
      [
        "Version",
        "1.0.0"
      ],
      [
        "Dependencies",
        "Tailwind CSS · Framer Motion · Lucide"
      ],
      [
        "Setup",
        "Node.js · npm ci · npm run build"
      ],
      [
        "Scope",
        "A dark 3D creator portfolio with a magnetic portrait, two scroll-driven GIF rows, character-reveal biography, five services and three stacking project cards. React + TypeScript; Node.js and a build required. Contact/Live Project open demo dialogs, with no real email or project destinations. Media requires internet; one unavailable Celestia GIF has a fallback tile."
      ]
    ],
    "zh": [
      [
        "Format",
        "React 18 · TypeScript · Vite"
      ],
      [
        "Version",
        "1.0.0"
      ],
      [
        "Dependencies",
        "Tailwind CSS · Framer Motion · Lucide"
      ],
      [
        "Setup",
        "Node.js · npm ci · npm run build"
      ],
      [
        "Scope",
        "深色3D创作者作品集，包含磁吸人像、双行滚动GIF、逐字显现介绍、五项服务及三张叠放项目卡。React + TypeScript，需要Node.js和构建。Contact/Live Project仅打开演示弹窗，未连接真实邮箱或项目地址。素材需联网；一个Celestia GIF源返回404，显示替代状态。"
      ]
    ]
  }
},
  t54: {
    "slug": "spaceedu",
    "cat": "education",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "Hero thiên văn với video Earth/Venus/Mars, chuyển hành tinh bằng hai nút cạnh và menu mobile. Một HTML có CSS/JS nội tuyến; tài nguyên hành tinh tải qua mạng. CTA khoá học là demo, chưa có đăng ký hay backend."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "A planetary video hero featuring Earth, Venus and Mars, side-planet switching and a mobile menu. One HTML with inline CSS/JS; planetary media requires a network connection. Course links are demo placeholders; no enrolment backend."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "Earth、Venus、Mars 行星视频首屏，支持两侧切换与移动菜单。单个 HTML 内嵌 CSS/JS，行星素材需要联网。课程入口为演示，不含报名后台。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "SpaceEdu",
        "desc": "Hero thiên văn với video Earth/Venus/Mars, chuyển hành tinh bằng hai nút cạnh và menu mobile. Một HTML có CSS/JS nội tuyến; tài nguyên hành tinh tải qua mạng. CTA khoá học là demo, chưa có đăng ký hay backend.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "en": {
        "name": "SpaceEdu",
        "desc": "A planetary video hero featuring Earth, Venus and Mars, side-planet switching and a mobile menu. One HTML with inline CSS/JS; planetary media requires a network connection. Course links are demo placeholders; no enrolment backend.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "zh": {
        "name": "SpaceEdu",
        "desc": "Earth、Venus、Mars 行星视频首屏，支持两侧切换与移动菜单。单个 HTML 内嵌 CSS/JS，行星素材需要联网。课程入口为演示，不含报名后台。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      }
    }
  },
  t55: {
    "slug": "mostar-city",
    "cat": "portfolio",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Local Ogg + remote PNG"
        ],
        [
          "Scope",
          "Trang kể chuyện Mostar theo cuộn: cầu Stari Most, phố cổ và slider địa danh lặp hai chiều. PNG nhiều lớp, font Ogg đi kèm và ba file HTML/CSS/JS. Nội dung du lịch demo; không có đặt tour."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Local Ogg + remote PNG"
        ],
        [
          "Scope",
          "A layered Mostar scroll story with Stari Most, the old town and an infinite sights slider. Includes the Ogg font and separate HTML/CSS/JS. Travel presentation only; no booking backend."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Local Ogg + remote PNG"
        ],
        [
          "Scope",
          "Mostar 多层图片滚动叙事，展示古桥、老城与无限景点滑块。附 Ogg 字体及独立 HTML/CSS/JS。旅游展示模板，不含预订后台。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "Mostar City",
        "desc": "Trang kể chuyện Mostar theo cuộn: cầu Stari Most, phố cổ và slider địa danh lặp hai chiều. PNG nhiều lớp, font Ogg đi kèm và ba file HTML/CSS/JS. Nội dung du lịch demo; không có đặt tour.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Scroll story"
        ]
      },
      "en": {
        "name": "Mostar City",
        "desc": "A layered Mostar scroll story with Stari Most, the old town and an infinite sights slider. Includes the Ogg font and separate HTML/CSS/JS. Travel presentation only; no booking backend.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Scroll story"
        ]
      },
      "zh": {
        "name": "Mostar City",
        "desc": "Mostar 多层图片滚动叙事，展示古桥、老城与无限景点滑块。附 Ogg 字体及独立 HTML/CSS/JS。旅游展示模板，不含预订后台。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Scroll story"
        ]
      }
    }
  },
  t56: {
    "slug": "fennec",
    "cat": "commerce",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "Hero AI automation tông cam với cáo GLB 3D, parallax theo chuột và menu clip-path từ pill thương hiệu. Video H.264 đi kèm; Three.js và GLB cần mạng. Liên kết mở thông tin demo; chưa có dịch vụ AI hay billing."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "A warm AI automation hero with a GLB fox, pointer parallax and a pill-origin clip-path menu. Includes H.264 video; Three.js and the model require a network connection. Links show demo information; no AI service or billing backend."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "暖橙色 AI 自动化首屏，含 GLB 狐狸、鼠标视差与胶囊展开菜单。附 H.264 视频；Three.js 与模型需要联网。链接展示演示信息，不含 AI 服务或计费后台。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "FENNEC",
        "desc": "Hero AI automation tông cam với cáo GLB 3D, parallax theo chuột và menu clip-path từ pill thương hiệu. Video H.264 đi kèm; Three.js và GLB cần mạng. Liên kết mở thông tin demo; chưa có dịch vụ AI hay billing.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "en": {
        "name": "FENNEC",
        "desc": "A warm AI automation hero with a GLB fox, pointer parallax and a pill-origin clip-path menu. Includes H.264 video; Three.js and the model require a network connection. Links show demo information; no AI service or billing backend.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "zh": {
        "name": "FENNEC",
        "desc": "暖橙色 AI 自动化首屏，含 GLB 狐狸、鼠标视差与胶囊展开菜单。附 H.264 视频；Three.js 与模型需要联网。链接展示演示信息，不含 AI 服务或计费后台。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      }
    }
  },
  t57: {
    "slug": "riverine-ai",
    "cat": "education",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "Hero regenerative AI trên nền video dòng sông, logo cây và bướm SVG, menu responsive và entrance WAAPI một lượt. Một HTML; font RV chưa cung cấp nên dùng fallback. Các liên kết neo là demo, không có section đích hoặc âm thanh thật."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "A regenerative AI river-video hero with tree-and-moth SVG branding, responsive navigation and a single WAAPI entrance. One HTML; RV fonts are not included and use the specified fallbacks. Anchor links and sound control are visual demo elements."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "河流视频上的再生 AI 首屏，树与蝴蝶 SVG 标识、响应式导航和一次性 WAAPI 入场。单个 HTML；未附 RV 字体，使用指定后备字体。锚点与声音按钮为视觉演示。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "riverine.ai",
        "desc": "Hero regenerative AI trên nền video dòng sông, logo cây và bướm SVG, menu responsive và entrance WAAPI một lượt. Một HTML; font RV chưa cung cấp nên dùng fallback. Các liên kết neo là demo, không có section đích hoặc âm thanh thật.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "en": {
        "name": "riverine.ai",
        "desc": "A regenerative AI river-video hero with tree-and-moth SVG branding, responsive navigation and a single WAAPI entrance. One HTML; RV fonts are not included and use the specified fallbacks. Anchor links and sound control are visual demo elements.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "zh": {
        "name": "riverine.ai",
        "desc": "河流视频上的再生 AI 首屏，树与蝴蝶 SVG 标识、响应式导航和一次性 WAAPI 入场。单个 HTML；未附 RV 字体，使用指定后备字体。锚点与声音按钮为视觉演示。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      }
    }
  },
  t58: {
    "slug": "freight-axis",
    "cat": "commerce",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "Hero logistics video tàu hàng từ trên cao, headline condensed và hai khối nội dung căn đối xứng qua trục đường ray. Một HTML không JS, entrance CSS một lượt, reflow portrait/phone. Font condensed dùng local(), cần mạng cho video."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "An aerial freight-video hero with condensed headlines and two rail-axis feature blocks. One HTML without JavaScript, a single CSS entrance and portrait/phone reflow. Uses locally installed condensed fonts and remote video."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Remote media"
        ],
        [
          "Scope",
          "货运列车航拍视频首屏，窄体标题与沿铁轨轴对称的信息区。单个 HTML、无 JavaScript、一次 CSS 入场和竖屏重排。使用本机窄体字体，视频需要联网。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "Freight Axis",
        "desc": "Hero logistics video tàu hàng từ trên cao, headline condensed và hai khối nội dung căn đối xứng qua trục đường ray. Một HTML không JS, entrance CSS một lượt, reflow portrait/phone. Font condensed dùng local(), cần mạng cho video.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "en": {
        "name": "Freight Axis",
        "desc": "An aerial freight-video hero with condensed headlines and two rail-axis feature blocks. One HTML without JavaScript, a single CSS entrance and portrait/phone reflow. Uses locally installed condensed fonts and remote video.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "zh": {
        "name": "Freight Axis",
        "desc": "货运列车航拍视频首屏，窄体标题与沿铁轨轴对称的信息区。单个 HTML、无 JavaScript、一次 CSS 入场和竖屏重排。使用本机窄体字体，视频需要联网。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      }
    }
  },
  t59: {
    "slug": "meridian",
    "cat": "communication",
    "access": "free",
    "version": "1.0.1",
    "video": true,
    "specs": {
      "vi": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "Footer một viewport màu sage với la bàn SVG, Fraunces/Inter và video cầu cạn khắc nét có xe ngựa chạy qua. Video H.264 đi kèm, blend multiply, nav desktop/tablet/mobile và năm tự cập nhật. Các liên kết # chưa nối trang thật."
        ]
      ],
      "en": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "A sage viewport footer with a compass SVG, Fraunces/Inter and an engraved viaduct coach video. Includes H.264 video, multiply blending, responsive footer navigation and the current year. Hash links are not connected to full pages."
        ]
      ],
      "zh": [
        [
          "Format",
          "HTML/CSS/JS · no build"
        ],
        [
          "Version",
          "1.0.1"
        ],
        [
          "Assets",
          "Bundled H.264"
        ],
        [
          "Scope",
          "鼠尾草色全屏页脚，含罗盘 SVG、Fraunces/Inter 与马车驶过高架桥的版画视频。附 H.264 视频、正片叠底、响应式导航及动态年份。# 链接尚未连接实际页面。"
        ]
      ]
    },
    "copy": {
      "vi": {
        "name": "Meridian",
        "desc": "Footer một viewport màu sage với la bàn SVG, Fraunces/Inter và video cầu cạn khắc nét có xe ngựa chạy qua. Video H.264 đi kèm, blend multiply, nav desktop/tablet/mobile và năm tự cập nhật. Các liên kết # chưa nối trang thật.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "en": {
        "name": "Meridian",
        "desc": "A sage viewport footer with a compass SVG, Fraunces/Inter and an engraved viaduct coach video. Includes H.264 video, multiply blending, responsive footer navigation and the current year. Hash links are not connected to full pages.",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      },
      "zh": {
        "name": "Meridian",
        "desc": "鼠尾草色全屏页脚，含罗盘 SVG、Fraunces/Inter 与马车驶过高架桥的版画视频。附 H.264 视频、正片叠底、响应式导航及动态年份。# 链接尚未连接实际页面。",
        "tags": [
          "HTML/CSS/JS",
          "Responsive",
          "Video"
        ]
      }
    }
  },

  t53: {
    slug: 'atrium-mtl',
    cat: 'portfolio',
    access: 'free',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'ATRIUM MTL',
        desc: 'Landing page bảo tàng và kho lưu trữ nhiếp ảnh kiến trúc Brutalist một khung nhìn trên nền giấy kem #f5f4ef: thẻ header trắng nổi bo góc dưới 22px, tiêu đề Archivo 900 4 dòng cỡ lớn (An archive / of light / cast in / stone), lưới mosaic 3–6 cột cuộn ngược chiều vô tận 14,6 giây kết hợp 4 ảnh kiến trúc đen trắng cùng các ô màu hạt film và chuỗi chuyển động WAAPI 2,1 giây.',
        tags: ['Bảo tàng & Lưu trữ', 'Mosaic cuộn vô tận', 'Brutalist Editorial'],
      },
      en: {
        name: 'ATRIUM MTL',
        desc: 'An editorial museum and brutalist architectural photography archive landing page on warm off-white paper (#f5f4ef): floating white header card with 22px bottom corners, four-line Archivo 900 uppercase display headline (An archive / of light / cast in / stone), a 3-to-6-column opposing infinite mosaic (14.6s loop) of monochrome photography and grain-textured primary color blocks, and a 2.1s WAAPI entrance choreography.',
        tags: ['Museum & Archive', 'Infinite Mosaic', 'Brutalist Editorial'],
      },
      zh: {
        name: 'ATRIUM MTL',
        desc: '暖白纸感（#f5f4ef）野兽派建筑摄影博物馆与档案单屏展示页：22px 下圆角悬浮白色页头、Archivo 900 四行超大标题（An archive / of light / cast in / stone）、3至6列反向无限循环马赛克网格（14.6秒循环，含四张黑白建筑摄影与胶片颗粒色块）及 2.1 秒 WAAPI 入场动效。',
        tags: ['博物馆与档案', '无限循环马赛克', '野兽派杂志风'],
      },
    },
    specs: {
      vi: [
        ['Định dạng', '1 file index.html tự chứa (inline CSS · SVG · JS)'],
        ['Gói tải', '13 file · 2 font biến thiên WOFF2 + 4 ảnh WebP + 1 SVG hạt'],
        ['Tương tác', '5 chế độ responsive (desk · tab-l · tab-p · mob-l · mob) · Menu drawer'],
        ['Chuyển động', 'WAAPI 2,1s bàn giao mượt sang marquee 14,6s ngược chiều'],
        ['Phạm vi', 'Showcase triển lãm & lưu trữ kiến trúc · không backend'],
      ],
      en: [
        ['Format', 'Self-contained index.html (inline CSS · SVG · JS)'],
        ['Package', '13 files · 2 variable WOFF2 fonts + 4 WebP photos + 1 grain SVG'],
        ['Interaction', '5 responsive modes (desk · tab-l · tab-p · mob-l · mob) · Menu drawer'],
        ['Motion', '2.1s WAAPI entrance with seamless 14.6s opposing marquee handoff'],
        ['Scope', 'Architectural archive & museum showcase · no backend'],
      ],
      zh: [
        ['格式', '单文件自包含 index.html（内联 CSS · SVG · JS）'],
        ['文件包', '13 个文件 · 2 个可变 WOFF2 字体 + 4 张 WebP + 1 个颗粒 SVG'],
        ['交互', '5 种响应式模式（desk · tab-l · tab-p · mob-l · mob）· 展开式菜单'],
        ['动态', '2.1 秒 WAAPI 入场无缝衔接 14.6 秒反向无限滚动'],
        ['范围', '建筑档案与展览展示页 · 无后端'],
      ],
    },
  },
  t52: {
    slug: 'maldives-escape',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    copy: {
      vi: {
        name: 'Maldives Escape',
        desc: 'Trang khám phá khu nghỉ dưỡng và biệt thự trên biển Maldives toàn màn hình lúc hoàng hôn với hồ bơi vô cực ánh sao, vòm kính mờ tròn bên trái chứa 2 thẻ dọc xem trước resort kèm nút viên thuốc trắng Book Now, chữ tiêu đề MALDIVES thanh mảnh cỡ lớn, 4 chấm phân trang đáy và bộ lọc 4 khu bảo tồn san hô.',
        tags: ['Khu nghỉ dưỡng Maldives', 'Vòm kính & 2 thẻ dọc', 'Hoàng hôn trên biển'],
      },
      en: {
        name: 'Maldives Escape',
        desc: 'A full-bleed Maldives overwater resort and island travel showcase featuring a sunset starlit infinity-pool deck hero, a circular frosted dome overlay framing two vertical resort preview cards with a white Book Now pill button, oversized thin geometric MALDIVES typography, 4 pagination dots and interactive atoll sanctuary filtering.',
        tags: ['Maldives Resort', 'Circular Dome & Cards', 'Overwater Villas'],
      },
      zh: {
        name: 'Maldives Escape',
        desc: '马尔代夫水上别墅与海岛度假全屏展示模板，配备日落星光无边泳池甲板主视觉、左侧圆形磨砂玻璃穹顶与双纵向度假村预览卡片、白色胶囊 Book Now 按钮、超大几何 MALDIVES 标题、底部四点分页及环礁别墅分类筛选。',
        tags: ['马尔代夫度假村', '圆形磨砂穹顶卡片', '水上别墅'],
      },
    },
    specs: {
      vi: [
        ['Định dạng', 'HTML / CSS / JavaScript thuần'],
        ['Gói tải', '10 file · 4 ảnh resort WebP tự tạo'],
        ['Tương tác', 'Mũi tên < / > · 2 thẻ dọc · 4 chấm đáy · lọc khu bảo tồn · nhảy cảnh'],
        ['Chuyển động', 'Crossfade cảnh nền · nhịp chuyển rAF hữu hạn · Pause motion'],
        ['Phạm vi', 'Showcase resort & du lịch biển đảo · liên hệ email/tel · không backend'],
      ],
      en: [
        ['Format', 'Plain HTML / CSS / JavaScript'],
        ['Package', '10 files · 4 original resort WebP photos'],
        ['Interaction', '< / > arrows · 2 vertical cards · 4 bottom dots · atoll filter · stage jump'],
        ['Motion', 'Hero crossfade · finite rAF card settle · Pause motion'],
        ['Scope', 'Resort & island travel showcase · email/tel enquiry · no backend'],
      ],
      zh: [
        ['格式', '纯 HTML / CSS / JavaScript'],
        ['文件包', '10 个文件 · 4 张原创度假村 WebP 照片'],
        ['交互', '< / > 箭头 · 双纵向卡片 · 4 个底部圆点 · 环礁筛选 · 主视觉预览'],
        ['动态', '主视觉淡入淡出 · 有限 rAF 卡片过渡 · 会话内暂停控制'],
        ['范围', '海岛度假村展示页 · 邮件/电话咨询 · 无后端'],
      ],
    },
  },
  t51: {
  "slug": "beyond-voyages",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "copy": {
    "vi": {
      "name": "Beyond Voyages",
      "desc": "Trang khám phá điểm đến và hành trình du lịch cao cấp với sân khấu phong cảnh toàn màn hình, vòng cung 5 điểm đến tương tác bên phải (Cameo Island, Koh Phi Phi Don, Lago di Braies, Cinque Terre, Grand Canal), bộ lọc vùng địa lý, 3 gói lịch trình mẫu và liên hệ concierge trực tiếp.",
      "tags": [
        "Du lịch & Điểm đến",
        "Vòng cung 5 cảnh",
        "Kính mờ / Hoàng hôn"
      ]
    },
    "en": {
      "name": "Beyond Voyages",
      "desc": "A luxury travel and destination discovery showcase with a full-bleed scenic hero stage, an interactive 5-destination curved orbital selector (Cameo Island, Koh Phi Phi Don, Lago di Braies, Cinque Terre, Grand Canal), regional atlas filtering, three bespoke itinerary packages and direct concierge enquiry links.",
      "tags": [
        "Travel & Destinations",
        "5-scene orbital arc",
        "Frosted glass"
      ]
    },
    "zh": {
      "name": "Beyond Voyages",
      "desc": "高端旅行与目的地探索展示页，采用全屏风景主视觉、右侧五目的地弧形轨道切换器（Cameo Island、Koh Phi Phi Don、Lago di Braies、Cinque Terre、Grand Canal）、区域筛选图鉴、三套定制行程方案及礼宾邮件咨询。",
      "tags": [
        "旅行与目的地",
        "5景弧形轨道",
        "磨砂玻璃"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "11 file · 5 ảnh phong cảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "Vòng cung 5 điểm đến · 5 chấm phân trang · lọc vùng · nhảy cảnh"
      ],
      [
        "Chuyển động",
        "Crossfade cảnh nền · nhịp chuyển rAF hữu hạn · Pause motion"
      ],
      [
        "Phạm vi",
        "Showcase du lịch & điểm đến · liên hệ email/tel · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "11 files · 5 original scenic WebP photos"
      ],
      [
        "Interaction",
        "5-destination orbital arc · 5 slide dots · region filter · stage jump"
      ],
      [
        "Motion",
        "Scenic crossfade · finite rAF copy pulse · session Pause motion"
      ],
      [
        "Scope",
        "Travel & destination showcase · mailto/tel concierge · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "11个文件 · 5张原创风景 WebP 图像"
      ],
      [
        "交互",
        "5目的地弧形轨道 · 5个分页点 · 区域筛选 · 舞台跳转"
      ],
      [
        "动态",
        "背景渐变切换 · 有限 rAF 动效 · 会话内暂停动画"
      ],
      [
        "范围",
        "旅行与目的地展示页 · 邮件/电话礼宾咨询 · 无后端"
      ]
    ]
  }
},
  t50: {
  "slug": "vesper-ai",
  "cat": "commerce",
  "access": "free",
  "version": "1.0.0",
  "copy": {
    "vi": {
      "name": "Vesper.ai",
      "desc": "Landing page hạ tầng AI vận hành một khung nhìn nền đen tuyền #000000: video nền 3D điện ảnh, thanh điều hướng liquid-metal, nút liquid-glass quét sáng 115°, tiêu đề H1 hai dòng cắt mặt nạ với chữ Instrument Serif nghiêng và chuỗi chuyển động 9-keyframe spring-settle.",
      "tags": [
        "Hạ tầng AI",
        "Liquid-metal & Glass",
        "Đen tuyền / Video"
      ]
    },
    "en": {
      "name": "Vesper.ai",
      "desc": "A single-viewport operational AI infrastructure landing page on pure black #000000 with a full-bleed cinematic hero video, liquid-metal navigation pills, 115° specular liquid-glass buttons, a two-line masked H1 with Instrument Serif italic accent and 9-keyframe spring-settle choreography.",
      "tags": [
        "AI infrastructure",
        "Liquid-metal & Glass",
        "Pure black / Video"
      ]
    },
    "zh": {
      "name": "Vesper.ai",
      "desc": "纯黑 #000000 单屏 AI 运营基础设施着陆页：全屏电影级背景视频、液态金属导航胶囊、115° 流光液态玻璃按钮、Instrument Serif 斜体双行遮罩主标题及 9 关键帧弹簧入场动效。",
      "tags": [
        "AI 基础设施",
        "液态金属与玻璃",
        "纯黑 / 视频"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 2 font WOFF2 + video H.264 cục bộ"
      ],
      [
        "Tương tác",
        "Liquid-metal nav · Liquid-glass CTA · Menu mobile · Pause motion"
      ],
      [
        "Chuyển động",
        "Chuỗi 9-keyframe spring-settle · H1 line-mask · Video nền lặp"
      ],
      [
        "Phạm vi",
        "Landing page hạ tầng AI · tĩnh · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 2 local WOFF2 fonts + H.264 hero video"
      ],
      [
        "Interaction",
        "Liquid-metal nav · Liquid-glass CTAs · Mobile menu · Pause motion"
      ],
      [
        "Motion",
        "9-keyframe spring-settle · H1 line-mask · Looping hero video"
      ],
      [
        "Scope",
        "AI infrastructure landing page · static · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9个文件 · 2个本地 WOFF2 字体 + H.264 视频"
      ],
      [
        "交互",
        "液态金属导航 · 液态玻璃按钮 · 移动菜单 · 会话内暂停动画"
      ],
      [
        "动态",
        "9关键帧弹簧入场 · H1 遮罩滑入 · 循环主视觉视频"
      ],
      [
        "范围",
        "AI 基础设施着陆页 · 静态 · 无后端"
      ]
    ]
  }
},
  t47: {
  "slug": "astro-armor",
  "cat": "commerce",
  "version": "1.0.0",
  "copy": {
    "vi": {
      "name": "ASTRO Armor",
      "desc": "Giao diện sản phẩm áo khoác nền kem, điểm nhấn cam và bố cục ba cột theo ảnh mẫu. Có chọn size, bốn phối màu, bảng size và giỏ demo trong phiên; không có thanh toán hay backend.",
      "tags": [
        "Thời trang",
        "Áo khoác",
        "Giỏ demo"
      ]
    },
    "en": {
      "name": "ASTRO Armor",
      "desc": "An ivory-and-orange puffer product page with a reference-led three-column composition. Includes size selection, four colour previews, a size guide and a page-session demo bag; no checkout or backend.",
      "tags": [
        "Fashion",
        "Outerwear",
        "Demo bag"
      ]
    },
    "zh": {
      "name": "ASTRO Armor",
      "desc": "奶油白与橙色羽绒服产品页面，采用参考图的三栏布局。包含尺码选择、四种配色预览、尺码表和会话内购物袋演示；无支付或后端。",
      "tags": [
        "时尚",
        "外套",
        "购物袋演示"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript"
      ],
      [
        "Gói tải",
        "9 file · ảnh cục bộ"
      ],
      [
        "Phạm vi",
        "Giao diện tĩnh · giỏ demo"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · local artwork"
      ],
      [
        "Scope",
        "Static template · demo bag"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML / CSS / JavaScript"
      ],
      [
        "文件包",
        "9个文件 · 本地图像"
      ],
      [
        "范围",
        "静态模板 · 购物袋演示"
      ]
    ]
  }
},
  t43: {
  "slug": "fresh-reddy",
  "cat": "commerce",
  "version": "1.0.0",
  "copy": {
    "vi": {
      "name": "Fresh & Reddy",
      "desc": "Giao diện dịch vụ cà phê văn phòng nền than, cụm ba cốc PNG trong suốt, nội dung dịch vụ và liên hệ.",
      "tags": [
        "Ẩm thực",
        "Ảnh trong suốt",
        "Responsive"
      ]
    },
    "en": {
      "name": "Fresh & Reddy",
      "desc": "A charcoal workplace-coffee landing page with three transparent cup renders, service sections and contact anchors.",
      "tags": [
        "Food & drink",
        "Transparent imagery",
        "Responsive"
      ]
    },
    "zh": {
      "name": "Fresh & Reddy",
      "desc": "炭黑色办公室咖啡服务页面，含三个透明咖啡杯图像、服务介绍及联系入口。",
      "tags": [
        "餐饮",
        "透明图像",
        "自适应"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript"
      ],
      [
        "Gói tải",
        "7 files"
      ],
      [
        "Phạm vi",
        "Giao diện tĩnh · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "7 files"
      ],
      [
        "Scope",
        "Static interface · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "7 files"
      ],
      [
        "范围",
        "静态界面 · 无后端"
      ]
    ]
  }
},
  t44: {
  "slug": "puro-amor",
  "cat": "commerce",
  "version": "1.0.0",
  "copy": {
    "vi": {
      "name": "Puro Amor",
      "desc": "Concept cà phê trắng–xanh đậm, cốc cà phê bắn nước và nội dung tiếng Bồ Đào Nha.",
      "tags": [
        "Ẩm thực",
        "Ảnh trong suốt",
        "Responsive"
      ]
    },
    "en": {
      "name": "Puro Amor",
      "desc": "A white-and-teal coffee concept with a coffee splash hero and Portuguese editorial content.",
      "tags": [
        "Food & drink",
        "Transparent imagery",
        "Responsive"
      ]
    },
    "zh": {
      "name": "Puro Amor",
      "desc": "白色与深青色咖啡概念页，含咖啡飞溅主视觉及葡萄牙语内容。",
      "tags": [
        "餐饮",
        "透明图像",
        "自适应"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript"
      ],
      [
        "Gói tải",
        "7 files"
      ],
      [
        "Phạm vi",
        "Giao diện tĩnh · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "7 files"
      ],
      [
        "Scope",
        "Static interface · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "7 files"
      ],
      [
        "范围",
        "静态界面 · 无后端"
      ]
    ]
  }
},
  t45: {
  "slug": "nourish-bowl",
  "cat": "commerce",
  "version": "1.0.0",
  "copy": {
    "vi": {
      "name": "Nourish Bowl",
      "desc": "Landing page thực phẩm nền xanh đêm với hai ảnh tô trái cây, mục nguyên liệu mở rộng và hướng dẫn chuẩn bị.",
      "tags": [
        "Ẩm thực",
        "Ảnh trong suốt",
        "Responsive"
      ]
    },
    "en": {
      "name": "Nourish Bowl",
      "desc": "A navy-and-cyan food landing page with two fruit bowl cutouts, expandable ingredients and preparation ideas.",
      "tags": [
        "Food & drink",
        "Transparent imagery",
        "Responsive"
      ]
    },
    "zh": {
      "name": "Nourish Bowl",
      "desc": "深蓝与青色健康饮食页面，含两张水果餐盘图像、可展开食材及制作建议。",
      "tags": [
        "餐饮",
        "透明图像",
        "自适应"
      ]
    }
  },
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript"
      ],
      [
        "Gói tải",
        "8 files"
      ],
      [
        "Phạm vi",
        "Giao diện tĩnh · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "8 files"
      ],
      [
        "Scope",
        "Static interface · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "8 files"
      ],
      [
        "范围",
        "静态界面 · 无后端"
      ]
    ]
  }
},
  t42: {
    slug: 'manganresto',
    cat: 'commerce',
    version: '1.0.0',
    video: true,
    specs: {
      vi: [
        ['Định dạng', 'HTML / CSS / JavaScript thuần'],
        ['Gói tải', '9 file · 3 ảnh WebP món ăn tự tạo'],
        ['Tương tác', 'Lọc danh mục món · tìm kiếm live · đặt bàn demo'],
        ['Chuyển động', 'Hiệu ứng đĩa nghiêng 3D · sóng nền cong · bật mặc định'],
        ['Phạm vi', 'Landing page nhà hàng ẩm thực · không backend']
      ],
      en: [
        ['Format', 'Plain HTML / CSS / JavaScript'],
        ['Package', '9 files · 3 original local food WebP images'],
        ['Interaction', 'Menu category filters · live search · table booking demo'],
        ['Motion', 'Hero plate kinetic tilt · curved split backdrop · default ON'],
        ['Scope', 'Gourmet restaurant landing page · no backend']
      ],
      zh: [
        ['格式', '原生 HTML / CSS / JavaScript'],
        ['下载包', '9个文件 · 3张原创本地美食WebP图像'],
        ['交互', '菜单分类筛选 · 实时搜索 · 订座演示'],
        ['动态', '主厨餐盘微动视角 · 流线双色背景 · 默认开启'],
        ['范围', '高级美食品鉴餐厅展示页 · 无后端']
      ]
    },
    copy: {
      vi: {
        name: 'Manganresto',
        desc: 'Landing page nhà hàng ẩm thực cao cấp phối màu đen và vàng hổ phách, đĩa mì Ý hải sản mực đen nổi bật, thẻ thực đơn bữa sáng/khai vị và huy hiệu đầu bếp.',
        tags: ['Nhà hàng', 'Ẩm thực cao cấp', 'Đen & Vàng hổ phách']
      },
      en: {
        name: 'Manganresto',
        desc: 'A gourmet dining and fine culinary landing page in charcoal and warm amber gold, featuring a centerpiece seafood squid ink pasta plate, breakfast/appetizer cards and chef accolades.',
        tags: ['Restaurant', 'Fine dining', 'Charcoal & Amber gold']
      },
      zh: {
        name: 'Manganresto',
        desc: '黑金色调高级美食餐厅展示页，配有标志性墨鱼汁海鲜意面餐盘、早午餐/开胃菜卡片及名厨勋章。',
        tags: ['餐厅', '精致餐饮', '黑金双色']
      }
    }
  },
  t41: {
  "slug": "beetbuh",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 3 ảnh WebP cục bộ tự tạo"
      ],
      [
        "Tương tác",
        "3 trạng thái xem · nút/phím/vuốt · phóng to ảnh"
      ],
      [
        "Chuyển động",
        "Chuyển góc hữu hạn · reveal khi cuộn · tạm dừng trong phiên"
      ],
      [
        "Phạm vi",
        "Concept tai nghe · liên hệ email · không thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 3 original local WebP images"
      ],
      [
        "Interaction",
        "3 view states · buttons/keys/swipe · image expansion"
      ],
      [
        "Motion",
        "Finite view transitions · scroll reveals · session pause"
      ],
      [
        "Scope",
        "Headphone concept · email enquiry · no checkout"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9个文件 · 3张原创本地WebP图像"
      ],
      [
        "交互",
        "3种视图 · 按钮/按键/滑动 · 图像放大"
      ],
      [
        "动态",
        "有限视角切换 · 滚动渐显 · 会话内暂停"
      ],
      [
        "范围",
        "耳机概念 · 邮件咨询 · 无支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "BeetBuh",
      "desc": "Landing page tai nghe màu cam trên nền ivory, chữ tiêu đề lớn, ảnh lifestyle và ba trạng thái xem sản phẩm có chuyển động.",
      "tags": [
        "Tai nghe",
        "3 trạng thái xem",
        "Ivory / cam"
      ]
    },
    "en": {
      "name": "BeetBuh",
      "desc": "An ivory-and-orange headphone landing page with oversized condensed type, lifestyle artwork and three animated product view states.",
      "tags": [
        "Headphones",
        "3 view states",
        "Ivory / orange"
      ]
    },
    "zh": {
      "name": "BeetBuh",
      "desc": "象牙白与橙色耳机展示页，配有大型窄体标题、生活方式图像及三种动态产品视图。",
      "tags": [
        "耳机",
        "3种视图",
        "象牙白 / 橙色"
      ]
    }
  }
},
  t40: {
  "slug": "sonicore",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "10 file · 4 ảnh WebP tai nghe tự tạo"
      ],
      [
        "Tương tác",
        "3 sân khấu âm thanh · 6 linh kiện tách lớp · 3 không gian · so sánh thông số"
      ],
      [
        "Chuyển động",
        "10 lớp hiệu ứng Vesper · vòng sao chổi · liquid-glass · sóng nhạc 35 cột"
      ],
      [
        "Phạm vi",
        "Showroom concept tai nghe · đặt trước qua email · không thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "10 files · 4 original headphone WebP renders"
      ],
      [
        "Interaction",
        "3 soundstages · 6 exploded parts · 3 spatial presets · spec comparison"
      ],
      [
        "Motion",
        "10 Vesper effect layers · comet rings · liquid-glass · 35-bar equalizer"
      ],
      [
        "Scope",
        "Headphone concept showroom · email pre-order enquiry · no checkout"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "10个文件 · 4张原创耳机 WebP 渲染图"
      ],
      [
        "交互",
        "3种声场 · 6个拆解部件 · 3种空间预设 · 参数对比"
      ],
      [
        "动态",
        "10层 Vesper 动效 · 彗星光环 · 液态玻璃 · 35段动态频谱"
      ],
      [
        "范围",
        "概念耳机展厅 · 邮件预订咨询 · 无支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Sonicore",
      "desc": "Showroom tai nghe âm thanh không gian nâng cấp hệ hiệu ứng Vesper: tai nghe lơ lửng 3D, vòng sao chổi ngược chiều, nút liquid-metal/liquid-glass quét sáng 115°, sơ đồ tách lớp phát sóng sonar và phổ nhạc 35 cột.",
      "tags": [
        "Tai nghe 3D",
        "Hiệu ứng Vesper",
        "Liquid Glass"
      ]
    },
    "en": {
      "name": "Sonicore",
      "desc": "A spatial-audio headphone showcase upgraded with the Vesper motion system: 3D headphone levitation, counter-rotating comet rings, 115° liquid-metal and liquid-glass shine sweeps, sonar-pulsing exploded hardware and a 35-bar dancing equalizer.",
      "tags": [
        "Spatial headphones",
        "Vesper motion",
        "Liquid Glass"
      ]
    },
    "zh": {
      "name": "Sonicore",
      "desc": "升级 Vesper 动效系统的空间音频耳机展示页：3D 悬浮耳机、反向旋转彗星光环、115° 液态金属与液态玻璃扫光、声呐脉冲六部件拆解图及 35 段跃动频谱。",
      "tags": [
        "空间音频耳机",
        "Vesper 动效",
        "液态玻璃"
      ]
    }
  }
},
  t39: {
  "slug": "firepower",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "7 file · ảnh chuột cục bộ tự tạo"
      ],
      [
        "Tương tác",
        "5 góc xem · nút/phím/vuốt · thông số mở rộng"
      ],
      [
        "Chuyển động",
        "Chuyển góc hai chiều · reveal khi cuộn · tạm dừng trong phiên"
      ],
      [
        "Phạm vi",
        "Concept chuột gaming · liên hệ email · không thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "7 files · original local mouse artwork"
      ],
      [
        "Interaction",
        "5 views · buttons/keys/swipe · native specifications"
      ],
      [
        "Motion",
        "Two-way view transitions · scroll reveals · session pause"
      ],
      [
        "Scope",
        "Gaming mouse concept · email enquiry · no checkout"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "7个文件 · 原创本地鼠标图像"
      ],
      [
        "交互",
        "5个视角 · 按钮/按键/滑动 · 原生参数展开"
      ],
      [
        "动态",
        "双向视角切换 · 滚动渐显 · 会话内暂停"
      ],
      [
        "范围",
        "游戏鼠标概念 · 邮件咨询 · 无支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Firepower",
      "desc": "Showroom chuột gaming nền than đen, điểm nhấn cyan, ảnh sản phẩm lớn và thư viện năm góc xem điều khiển bằng nút, phím hoặc vuốt.",
      "tags": [
        "Chuột gaming",
        "5 góc xem",
        "Đen / cyan"
      ]
    },
    "en": {
      "name": "Firepower",
      "desc": "A charcoal-and-cyan gaming mouse showcase with oversized product imagery and five detail views controlled by buttons, arrow keys or swipe.",
      "tags": [
        "Gaming mouse",
        "5 product views",
        "Dark / cyan"
      ]
    },
    "zh": {
      "name": "Firepower",
      "desc": "炭黑与青色游戏鼠标展示页，配有大型产品图像和五个细节视角，支持按钮、方向键和滑动切换。",
      "tags": [
        "游戏鼠标",
        "5个视角",
        "深色 / 青色"
      ]
    }
  }
},
  t38: {
  "slug": "backbest-800",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 3 ảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "3 phối màu · 6 cỡ đệm tai · hotspot · giỏ tư vấn trong phiên"
      ],
      [
        "Chuyển động",
        "Chuyển hai chiều · vuốt/phím · cảnh cuộn"
      ],
      [
        "Phạm vi",
        "Showroom concept · email · không bán hàng/thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 3 original WebP images"
      ],
      [
        "Interaction",
        "3 finishes · 6 cushion fits · hotspots · session enquiry bag"
      ],
      [
        "Motion",
        "Two-way transitions · swipe/keys · scroll scene"
      ],
      [
        "Scope",
        "Concept showroom · email · no retail sales/payments"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9 个文件 · 3 张原创 WebP"
      ],
      [
        "交互",
        "3 种配色 · 6 种耳垫规格 · 热点 · 会话咨询袋"
      ],
      [
        "动态",
        "双向切换 · 滑动/按键 · 滚动场景"
      ],
      [
        "范围",
        "概念展厅 · 邮件 · 无零售销售或支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "BackBest 800",
      "desc": "Showroom tai nghe không dây nền đen đỏ với các vòng đồng tâm phát sáng và ba ảnh tai nghe tách nền tự tạo. Chọn phối màu Đen/Trắng/Đỏ và kiểu đệm tai, xem chi tiết màng loa 40mm và khớp gập qua hotspot, giỏ tư vấn trong phiên, email và cảnh kỹ thuật cuộn. Chuyển hai chiều bằng nút, phím hoặc vuốt; Sound preview là hoạt cảnh phối màu 4.2 giây, không phải luồng âm thanh hay video quay thật. Giá và thông số minh họa; không có thanh toán hoặc backend.",
      "tags": [
        "Showroom tai nghe",
        "3 phối màu chân thực",
        "Chuyển hai chiều"
      ]
    },
    "en": {
      "name": "BackBest 800",
      "desc": "An obsidian-and-crimson wireless headphone showroom with glowing concentric target rings and three original photoreal finish cutouts. Colourway and cushion-fit selection, 40mm driver and hinge hotspots, a session purchase enquiry bag, email and a scroll-linked acoustic engineering scene. Directional buttons, keys and swipe; Sound preview is a 4.2-second colourway sequence, not audio/video stream footage. Illustrative price and specs; no retail checkout, payments or backend.",
      "tags": [
        "Headphone showroom",
        "3 photoreal finishes",
        "Directional transitions"
      ]
    },
    "zh": {
      "name": "BackBest 800",
      "desc": "黑红配色无线耳机展厅，含发光同心圆环与三张原创写实配色切图。支持黑/白/红配色与耳垫规格选择、40mm驱动单元与折叠铰链热点、会话购买咨询袋、邮件与滚动声学工程场景。按钮、按键或滑动双向切换；Sound preview为4.2秒配色动画而非实拍音视频。价格与参数为示例，无零售结账、支付或后端。",
      "tags": [
        "无线耳机展厅",
        "3 种写实配色",
        "双向切换"
      ]
    }
  }
},
  t37: {
  "slug": "airmax-plus",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 3 ảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "3 phối màu · 6 cỡ US · hotspot · giỏ tư vấn trong phiên"
      ],
      [
        "Chuyển động",
        "Chuyển hai chiều · vuốt/phím · cảnh cuộn"
      ],
      [
        "Phạm vi",
        "Showroom concept · email · không bán hàng/thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 3 original WebP images"
      ],
      [
        "Interaction",
        "3 finishes · 6 US sizes · hotspots · session enquiry bag"
      ],
      [
        "Motion",
        "Two-way transitions · swipe/keys · scroll scene"
      ],
      [
        "Scope",
        "Concept showroom · email · no retail sales/payments"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9 个文件 · 3 张原创 WebP"
      ],
      [
        "交互",
        "3 种配色 · 6 个美码 · 热点 · 会话咨询袋"
      ],
      [
        "动态",
        "双向切换 · 滑动/按键 · 滚动场景"
      ],
      [
        "范围",
        "概念展厅 · 邮件 · 无零售销售或支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "AirMax Plus",
      "desc": "Showroom giày thể thao nền tối với dải sóng lưới cam 3D và ba ảnh giày tách nền tự tạo. Chọn phối màu/cỡ US, xem chi tiết đệm Tuned Air và khung TPU, giỏ tư vấn đặt trước trong phiên, email và cảnh kỹ thuật cuộn. Chuyển hai chiều bằng nút, phím hoặc vuốt; Watch preview là hoạt cảnh phối màu 4.2 giây, không phải video quay thật. Giá và thông số minh họa; không có thanh toán hoặc backend.",
      "tags": [
        "Showroom giày thể thao",
        "3 phối màu chân thực",
        "Chuyển hai chiều"
      ]
    },
    "en": {
      "name": "AirMax Plus",
      "desc": "A dark sneaker showroom with a 3D orange wireframe ribbon wave and three original photoreal finish cutouts. Colourway/US size selection, Tuned Air and TPU cage hotspots, a session pre-order enquiry bag, email and a scroll-linked engineering scene. Directional buttons, keys and swipe; Watch preview is a 4.2-second colourway sequence, not video footage. Illustrative price and specs; no retail checkout, payments or backend.",
      "tags": [
        "Sneaker showroom",
        "3 photoreal finishes",
        "Directional transitions"
      ]
    },
    "zh": {
      "name": "AirMax Plus",
      "desc": "深色运动鞋展厅，含3D橙色线框波浪与三张原创写实配色切图。支持配色/美码选择、Tuned Air与TPU骨架热点、会话预订咨询袋、邮件与滚动工程场景。按钮、按键或滑动双向切换；Watch preview为4.2秒配色动画而非实拍视频。价格与参数为示例，无零售结账、支付或后端。",
      "tags": [
        "运动鞋展厅",
        "3 种写实配色",
        "双向切换"
      ]
    }
  }
},
  t36: {
  "slug": "aerosix",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 3 ảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "3 màu · 6 cỡ · hotspot · giỏ tư vấn trong phiên"
      ],
      [
        "Chuyển động",
        "Chuyển hai chiều · vuốt/phím · cảnh cuộn"
      ],
      [
        "Phạm vi",
        "Showroom concept · email · không bán xe/thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 3 original WebP images"
      ],
      [
        "Interaction",
        "3 finishes · 6 sizes · hotspots · session enquiry bag"
      ],
      [
        "Motion",
        "Two-way transitions · swipe/keys · scroll scene"
      ],
      [
        "Scope",
        "Concept showroom · email · no bicycle sales/payments"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9 个文件 · 3 张原创 WebP"
      ],
      [
        "交互",
        "3 种配色 · 6 个尺码 · 热点 · 会话咨询袋"
      ],
      [
        "动态",
        "双向切换 · 滑动/按键 · 滚动场景"
      ],
      [
        "范围",
        "概念展厅 · 邮件 · 无自行车销售或支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "AeroSix",
      "desc": "Showroom xe đạp khí động học nền tối, chữ FASTER EVERYWHERE lớn sau xe và ba ảnh xe chân thực tự tạo. Chọn màu/cỡ, xem chi tiết linh kiện, giỏ tư vấn trong phiên, email và cảnh chuyển động theo cuộn. Chuyển hai chiều bằng nút, phím hoặc vuốt; See it in action là hoạt cảnh thiết kế, không phải footage. Giá, cấu hình và điều khoản giao hàng minh họa; không có bán xe, thanh toán hoặc backend.",
      "tags": [
        "Showroom xe đạp",
        "3 màu chân thực",
        "Chuyển hai chiều"
      ]
    },
    "en": {
      "name": "AeroSix",
      "desc": "A dark aero-bicycle showroom with oversized FASTER EVERYWHERE type and three original photoreal finish images. Finish/size selection, component hotspots, a session enquiry bag, email and a scroll-linked scene. Directional buttons, keys and swipe; See it in action is a design sequence, not riding footage. Illustrative prices, equipment and shipping terms; no bicycle sales, payments or backend.",
      "tags": [
        "Bicycle showroom",
        "3 photoreal finishes",
        "Directional transitions"
      ]
    },
    "zh": {
      "name": "AeroSix",
      "desc": "深色空气动力自行车展厅，含大型FASTER EVERYWHERE文字与三张原创写实配色图。支持配色/尺码、部件热点、会话咨询袋、邮件与滚动场景。按钮、按键或滑动双向切换；See it in action为设计动画而非骑行录像。价格、配置与配送条款为示例，无自行车销售、支付或后端。",
      "tags": [
        "自行车展厅",
        "3 种写实配色",
        "双向切换"
      ]
    }
  }
},
  t35: {
  "slug": "motora",
  "cat": "commerce",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "8 file · 2 ảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "5 màu · hotspot · cấu hình trong phiên"
      ],
      [
        "Chuyển động",
        "Đổi màu hai chiều · ảnh nội thất theo cuộn"
      ],
      [
        "Phạm vi",
        "Showroom concept · email · không bán xe/thanh toán"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "8 files · 2 original WebP images"
      ],
      [
        "Interaction",
        "5 finishes · hotspots · session configuration"
      ],
      [
        "Motion",
        "Directional finishes · scroll-linked cabin"
      ],
      [
        "Scope",
        "Concept showroom · email · no vehicle sales/payments"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "8 个文件 · 2 张原创 WebP"
      ],
      [
        "交互",
        "5 种配色 · 热点 · 会话配置"
      ],
      [
        "动态",
        "双向配色切换 · 随滚动移动的内饰图"
      ],
      [
        "范围",
        "概念展厅 · 邮件 · 无车辆销售或支付"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Motora",
      "desc": "Showroom ô tô nền sáng với coupe vàng chân thực tự tạo, 5 màu ngoại thất, các điểm xem chi tiết và thẻ thông số. Cấu hình cục bộ, lưu trong phiên, tìm mẫu xe, menu bàn phím và ảnh nội thất chuyển động theo cuộn. Màu dùng bộ lọc ảnh; lựa chọn mâm chỉ đổi nội dung tư vấn. Dữ liệu minh họa, không có bán xe, thanh toán hoặc backend.",
      "tags": [
        "Showroom ô tô",
        "5 màu ngoại thất",
        "Cấu hình concept"
      ]
    },
    "en": {
      "name": "Motora",
      "desc": "A light automotive showroom with an original photoreal gold coupe, five visual finishes, detail hotspots and specification cards. Local configuration, session save, model search, keyboard menu and a scroll-linked cabin image. Finishes use image filters; wheel preferences update the enquiry text. Illustrative data, no vehicle sales, payments or backend.",
      "tags": [
        "Automotive showroom",
        "5 visual finishes",
        "Concept configuration"
      ]
    },
    "zh": {
      "name": "Motora",
      "desc": "浅色汽车展厅，含原创写实金色轿跑、五种视觉配色、细节热点和参数卡片。本地配置、会话保存、车型搜索、键盘菜单与随滚动移动的内饰图。配色使用图像滤镜；轮毂偏好仅更新咨询文字。数据为示例，无车辆销售、支付或后端。",
      "tags": [
        "汽车展厅",
        "5 种视觉配色",
        "概念配置"
      ]
    }
  }
},
  t34: {
  "slug": "semaan",
  "cat": "portfolio",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "9 file · 3 ảnh WebP tự tạo"
      ],
      [
        "Tương tác",
        "Menu · chi tiết tác phẩm/dịch vụ · scroll reveal"
      ],
      [
        "Phạm vi",
        "Portfolio tĩnh · email · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "9 files · 3 original WebP images"
      ],
      [
        "Interaction",
        "Menu · work/service details · scroll reveals"
      ],
      [
        "Scope",
        "Static portfolio · email · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "9 个文件 · 3 张原创 WebP"
      ],
      [
        "交互",
        "菜单 · 作品/服务描述 · 滚动渐显"
      ],
      [
        "范围",
        "静态作品集 · 邮件 · 无后端"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Semaan",
      "desc": "Portfolio designer với hero chia đôi cam và trắng, chữ CREATE cao và chân dung đeo kính phản chiếu ánh cam tự tạo. Ba tác phẩm concept, giới thiệu, dịch vụ mở rộng và liên hệ email. Menu bàn phím, scroll reveal hữu hạn; lời chứng thực được ghi rõ là nội dung mẫu. HTML/CSS/JS thuần, không backend.",
      "tags": [
        "Portfolio designer",
        "Chân dung tự tạo",
        "Cam / trắng"
      ]
    },
    "en": {
      "name": "Semaan",
      "desc": "A designer portfolio with an orange/white split hero, tall CREATE typography and an original amber-lit mirrored-sunglasses portrait. Three concept studies, about, expandable services and email contact. Keyboard menu and finite scroll reveals; testimonial clearly labelled as sample content. Plain HTML/CSS/JS, no backend.",
      "tags": [
        "Designer portfolio",
        "Original portrait",
        "Orange / white"
      ]
    },
    "zh": {
      "name": "Semaan",
      "desc": "设计师作品集，含橙白分屏主视觉、高挑 CREATE 字体与原创暖橙镜面墨镜肖像。包含三项概念作品、个人介绍、可展开服务与邮件联系。支持键盘菜单和有限滚动渐显；客户评价明确标注为示例内容。原生 HTML/CSS/JS，无后端。",
      "tags": [
        "设计师作品集",
        "原创肖像",
        "橙色 / 白色"
      ]
    }
  }
},
  t33: {
  "slug": "ais-folio",
  "cat": "portfolio",
  "version": "1.0.0",
  "video": true,
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML / CSS / JavaScript thuần"
      ],
      [
        "Gói tải",
        "8 file · nhân vật và 6 poster tự tạo"
      ],
      [
        "Tương tác",
        "Menu · mô tả tác phẩm · scroll reveal"
      ],
      [
        "Phạm vi",
        "Portfolio tĩnh · email · không backend"
      ]
    ],
    "en": [
      [
        "Format",
        "Plain HTML / CSS / JavaScript"
      ],
      [
        "Package",
        "8 files · original character and 6 posters"
      ],
      [
        "Interaction",
        "Menu · artwork descriptions · scroll reveals"
      ],
      [
        "Scope",
        "Static portfolio · email · no backend"
      ]
    ],
    "zh": [
      [
        "格式",
        "原生 HTML / CSS / JavaScript"
      ],
      [
        "下载包",
        "8 个文件 · 原创角色与6张海报"
      ],
      [
        "交互",
        "菜单 · 作品描述 · 滚动渐显"
      ],
      [
        "范围",
        "静态作品集 · 邮件 · 无后端"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "AIS Folio",
      "desc": "Portfolio sáng tạo tông cyan và xanh đen với nhân vật anime mặc hijab tự tạo, nền lưới, bảng giới thiệu, kinh nghiệm, sáu poster và cột công cụ. Menu bàn phím, mô tả tác phẩm mở bằng details và hiệu ứng hiện khi cuộn. Nội dung cá nhân là minh họa; liên hệ mở ứng dụng email, không có backend.",
      "tags": [
        "Portfolio anime",
        "Ảnh tự tạo",
        "Cyan / navy"
      ]
    },
    "en": {
      "name": "AIS Folio",
      "desc": "A cyan and navy creative portfolio with an original hijab anime character, grid backdrop, profile, experience, six posters and a software column. Keyboard navigation, native expandable artwork descriptions and finite scroll reveals. Illustrative personal content; contact opens an email app. No backend.",
      "tags": [
        "Anime portfolio",
        "Original artwork",
        "Cyan / navy"
      ]
    },
    "zh": {
      "name": "AIS Folio",
      "desc": "青色与深蓝创意作品集，含原创戴头巾动漫角色、网格背景、个人介绍、经历、六张海报与工具栏。支持键盘菜单、原生作品描述展开和有限滚动渐显。个人内容为示例；联系打开邮件应用，不含后端。",
      "tags": [
        "动漫作品集",
        "原创图像",
        "青色 / 深蓝"
      ]
    }
  }
},
  t32: {
    slug: 'leaflit', cat: 'entertainment', version: '1.0.0',
    specs: {
      vi: [['Định dạng', 'HTML / CSS / JavaScript thuần'], ['Gói tải', '14 file · 8 bìa WebP tự tạo'], ['Thư viện', 'Tìm tên/tác giả · lọc thể loại'], ['Lưu trữ', 'Sách đã lưu · hồ sơ · localStorage'], ['Phạm vi', 'Chạy cục bộ · không ebook hoặc backend']],
      en: [['Format', 'Plain HTML / CSS / JavaScript'], ['Package', '14 files · 8 original WebP covers'], ['Library', 'Title/author search · genre filters'], ['Storage', 'Saved books · profile · localStorage'], ['Scope', 'Browser-local · no ebooks or backend']],
      zh: [['格式', '原生 HTML / CSS / JavaScript'], ['下载包', '14 个文件 · 8 张原创 WebP 封面'], ['书库', '书名/作者搜索 · 类型筛选'], ['存储', '收藏图书 · 昵称 · localStorage'], ['范围', '浏览器本地 · 不含电子书或后端']],
    },
    copy: {
      vi: { name: 'Leaflit', desc: 'Giao diện thư viện sách nền sáng với sidebar, sách đọc gần đây, kệ sách mới và tác giả. Tám bìa minh họa chân thực tự tạo; tìm theo tên/tác giả, lọc thể loại, lưu/bỏ lưu sách và đổi tên hồ sơ. Dữ liệu lưu cục bộ, đồng bộ giữa tab cùng trình duyệt. Không kèm nội dung ebook, tài khoản hoặc backend.', tags: ['Thư viện sách', 'Bìa ảnh gốc', 'Tìm kiếm & lưu sách'] },
      en: { name: 'Leaflit', desc: 'A light personal book library with a sidebar, recent reads, new releases and authors. Eight original realistic illustrated covers, title/author search, genre filters, saved books and editable display name. Browser-local persistence and same-origin tab sync. No full ebooks, accounts or backend.', tags: ['Book library', 'Original cover art', 'Search & saved books'] },
      zh: { name: 'Leaflit', desc: '浅色个人书库界面，含侧边栏、最近阅读、新书与作者。八张原创写实封面，支持书名/作者搜索、类型筛选、收藏和昵称编辑。数据保存在本地浏览器，并在同源标签页间同步。不含完整电子书、账户或后端。', tags: ['个人书库', '原创封面', '搜索与收藏'] },
    },
  },
  t31: {
    slug: 'chronoform', cat: 'commerce', version: '1.0.1', video: true,
    specs: {
      vi: [['Định dạng', 'HTML / CSS / JavaScript · WebGL thuần'], ['Gói tải', '28 file · 21 ảnh WebP gốc'], ['Bộ sưu tập', '11 mẫu · bộ lọc · chi tiết trước/sau'], ['Chuyển động', '4 mẫu hero · xoay 3D · cảnh cuộn'], ['Phạm vi', 'Giỏ tư vấn trong phiên · không thanh toán']],
      en: [['Format', 'HTML / CSS / JavaScript · native WebGL'], ['Package', '28 files · 21 original WebP images'], ['Collection', '11 models · filters · front/back detail'], ['Motion', '4 featured models · 3D rotation · scroll scene'], ['Scope', 'Session enquiry bag · no payments']],
      zh: [['格式', 'HTML / CSS / JavaScript · 原生 WebGL'], ['下载包', '28 个文件 · 21 张原创 WebP'], ['系列', '11 款 · 筛选 · 正反面详情'], ['动态', '4 款主展示 · 3D 旋转 · 滚动场景'], ['范围', '会话咨询袋 · 无支付']],
    },
    copy: {
      vi: { name: 'Chronoform', desc: 'Showroom đồng hồ cơ theo phong cách điện ảnh: 4 mẫu hero chuyển hai chiều, đồng hồ WebGL xoay và xem trước/sau, thư viện 11 mẫu với bộ lọc, trang chi tiết và giỏ tư vấn trong phiên. Ảnh gốc tự tạo; ảnh dự phòng khi WebGL bị chặn. Giá và thông số minh họa, không có thanh toán hoặc backend.', tags: ['Đồng hồ 3D', 'Chuyển mẫu', 'Thư viện & bộ lọc'] },
      en: { name: 'Chronoform', desc: 'A cinematic mechanical-watch showroom: four directional hero models, native WebGL rotation and front/back inspection, an eleven-model filtered collection, detail views and a session enquiry bag. Original artwork with image fallback when WebGL is blocked. Illustrative prices/specs; no payment or backend.', tags: ['3D watches', 'Model transitions', 'Collection & filters'] },
      zh: { name: 'Chronoform', desc: '电影感机械腕表展厅：四款双向主展示、原生 WebGL 旋转与正反面查看、十一款筛选系列、详情页和会话咨询袋。原创图像，WebGL 被阻止时使用图片备用。价格与规格为示例，不含支付或后端。', tags: ['3D 腕表', '型号切换', '系列与筛选'] },
    },
  },
  t30: {
    slug: 'shopluxe', cat: 'commerce', version: '1.0.0', video: true,
    specs: {
      vi: [['Định dạng', 'HTML / CSS / JavaScript'], ['Gói tải', '20 file · 14 ảnh WebP tối ưu'], ['Tính năng', 'Carousel hero · 7 danh mục · giỏ hàng phiên'], ['Tương tác', 'Bộ lọc · tìm kiếm · toast thông báo'], ['Phạm vi', 'Giao diện tĩnh · demo only · không backend']],
      en: [['Format', 'HTML / CSS / JavaScript'], ['Package', '20 files · 14 optimized WebP images'], ['Features', 'Hero carousel · 7 categories · in-session cart'], ['Interactions', 'Filters · search drawer · toast alerts'], ['Scope', 'Static template · demo only · no backend']],
      zh: [['格式', 'HTML / CSS / JavaScript'], ['下载包', '20 个文件 · 14 张优化 WebP'], ['功能', 'Hero 轮播 · 7 大分类 · 会话购物车'], ['交互', '筛选 · 搜索抽屉 · 提示通知'], ['范围', '静态模板 · 仅限演示 · 无后端']],
    },
    copy: {
      vi: { name: 'Shopluxe', desc: 'Giao diện cửa hàng phong cách sống và thương mại điện tử hiện đại. Khẩu hiệu "Everything For Everyone", carousel sản phẩm nổi bật hai chiều, dải 7 danh mục bo góc, lưới sản phẩm thịnh hành với đánh giá sao, tính năng thêm giỏ hàng có số đếm động trong phiên, 3 thẻ ưu đãi và khối bản tin tin cậy.', tags: ['Thương mại điện tử', 'Lifestyle shop', 'Carousel'] },
      en: { name: 'Shopluxe', desc: 'A modern e-commerce and lifestyle storefront template. Tagline "Everything For Everyone", dual-direction hero carousel, 7 rounded category cards, trending product grid with star ratings, in-session dynamic cart badge, 3 value cards and customer trust social proof.', tags: ['E-commerce', 'Lifestyle shop', 'Carousel'] },
      zh: { name: 'Shopluxe', desc: '现代生活方式与电子商务独立站模板。标语“Everything For Everyone”，支持双向 Hero 轮播、7 大精选圆角分类卡片、带星级评价的热门商品网格、动态会话购物车角标、3 大优惠特色卡片及真实客户信任展示。', tags: ['电子商务', '生活商店', '轮播展示'] },
    },
  },
  t29: {
    slug: 'orbit-academy', cat: 'education', version: '1.0.0', video: true,
    specs: {
      vi: [['Định dạng', 'HTML / CSS / JavaScript'], ['Gói tải', '10 file · 4 ảnh WebP tự tạo'], ['Học tập', '3 chủ đề · quiz · tiến độ trong phiên'], ['Chuyển động', 'Carousel 3 cảnh · scroll parallax'], ['Phạm vi', 'Không LMS, tài khoản hoặc chứng chỉ']],
      en: [['Format', 'HTML / CSS / JavaScript'], ['Package', '10 files · 4 original WebP images'], ['Learning', '3 topics · quizzes · session progress'], ['Motion', '3-world carousel · scroll parallax'], ['Scope', 'No LMS, accounts or certificates']],
      zh: [['格式', 'HTML / CSS / JavaScript'], ['下载包', '10 个文件 · 4 张原创 WebP'], ['学习', '3 个主题 · 测验 · 会话进度'], ['动态', '3 场景轮播 · 滚动视差'], ['范围', '不含 LMS、账户或证书']],
    },
    copy: {
      vi: { name: 'Orbit Academy', desc: 'Giao diện giáo dục thiên văn với cảnh phi hành gia và hành tinh tự tạo. Ba lộ trình Trái Đất, hành tinh và thiên thạch, tìm kiếm chủ đề cục bộ, bài học dạng dialog, câu hỏi ôn tập có phản hồi và tiến độ trong phiên. Carousel hai chiều, vuốt và cảnh cuộn; kiến thức kèm nguồn NASA, không liên kết hay được NASA bảo trợ. Không kèm LMS hoặc chứng chỉ.', tags: ['Giáo dục thiên văn', 'Quiz', 'Scroll animation'] },
      en: { name: 'Orbit Academy', desc: 'An astronomy education interface with original astronaut and planetary concept art. Three Earth, planet and meteor learning paths, local topic search, lesson dialogs, feedback quizzes and session progress. Directional carousel, swipe and scroll storytelling; NASA reading sources, no affiliation or endorsement. No LMS or certificates.', tags: ['Astronomy education', 'Quizzes', 'Scroll animation'] },
      zh: { name: 'Orbit Academy', desc: '天文教育界面，含原创宇航员与行星概念图。提供地球、行星、流星三个学习路径、本地主题搜索、课程弹窗、反馈测验和会话进度。支持双向轮播、滑动和滚动叙事，附 NASA 科学阅读来源，不代表合作或背书。不含 LMS 或证书。', tags: ['天文教育', '测验', '滚动动画'] },
    },
  },
  t28: {
    slug: 'verdant', cat: 'commerce', version: '1.0.0', video: true,
    specs: {
      vi: [['Định dạng', 'HTML / CSS / JavaScript'], ['Gói tải', '8 file · 2 ảnh WebP tự tạo'], ['Tương tác', '3 vị · carousel · cảnh cuộn'], ['Phụ thuộc', 'Không framework, API hoặc build'], ['Liên hệ', 'Email · không đặt hàng/thanh toán']],
      en: [['Format', 'HTML / CSS / JavaScript'], ['Package', '8 files · 2 original WebP images'], ['Interactions', '3 flavours · carousel · scroll scene'], ['Dependencies', 'No framework, API or build'], ['Contact', 'Email · no orders or payments']],
      zh: [['格式', 'HTML / CSS / JavaScript'], ['下载包', '8 个文件 · 2 张原创 WebP'], ['交互', '3 种口味 · 轮播 · 滚动场景'], ['依赖', '无需框架、API 或构建'], ['联系', '邮件 · 不含下单或支付']],
    },
    copy: {
      vi: { name: 'Verdant', desc: 'Giao diện café nền kem và xanh matcha, ảnh đồ uống tự tạo với ba vị matcha, mango và strawberry. Chuyển sản phẩm theo hai hướng, vuốt và phím; chọn size, dialog chi tiết và cảnh ly chuyển động theo cuộn. Liên hệ qua email, không kèm đặt hàng hoặc thanh toán.', tags: ['Café & đồ uống', 'Carousel', 'Scroll animation'] },
      en: { name: 'Verdant', desc: 'A cream and matcha-green café showcase with original imagery and three flavours: matcha, mango and strawberry. Directional product transitions, swipe and keyboard controls, size preferences, detail dialogs and a scroll-driven drink scene. Email enquiry; no ordering or payment service.', tags: ['Café & drinks', 'Carousel', 'Scroll animation'] },
      zh: { name: 'Verdant', desc: '奶油白与抹茶绿咖啡馆展示页面，含原创饮品图及抹茶、芒果、草莓三种口味。支持双向轮播、滑动与键盘、尺寸偏好、详情弹窗和滚动饮品场景。通过邮件联系，不含下单或支付服务。', tags: ['咖啡与饮品', '轮播', '滚动动画'] },
    },
  },
  t27: {
  "slug": "dualplay",
  "cat": "commerce",
  "version": "1.0.0",
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML · CSS · JS"
      ],
      [
        "Gói tải",
        "6 file chính + 3 ảnh WebP"
      ],
      [
        "Chuyển động",
        "Carousel vòng tròn thủ công · 1,3 giây"
      ],
      [
        "Giỏ hàng",
        "Giỏ demo trong phiên · Không thanh toán"
      ],
      [
        "Hướng dẫn",
        "10 bước · 12 prompt AI"
      ],
      [
        "Giấy phép",
        "Website cá nhân/khách hàng; không cấp quyền nhãn hiệu"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML · CSS · JS"
      ],
      [
        "Package",
        "6 core files + 3 WebP images"
      ],
      [
        "Motion",
        "Manual circular carousel · 1.3 seconds"
      ],
      [
        "Cart",
        "Session demo cart · No checkout"
      ],
      [
        "Guide",
        "10 steps · 12 AI prompts"
      ],
      [
        "Licence",
        "Personal/client websites; no trademark rights"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML · CSS · JS"
      ],
      [
        "下载包",
        "6个核心文件 + 3张WebP图片"
      ],
      [
        "动画",
        "手动环形轮播 · 1.3秒"
      ],
      [
        "购物车",
        "会话内演示购物车 · 无支付"
      ],
      [
        "指南",
        "10个步骤 · 12个AI提示词"
      ],
      [
        "授权",
        "个人/客户网站使用；不授予商标权"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Dualplay",
      "desc": "Showroom tay cầm với ba thiết kế concept, Genshin Impact hiển thị đầu tiên. Carousel vòng tròn khi bấm hoặc vuốt, nền đổi màu, hover, scroll reveal và màn xem sản phẩm sáu giây. Giỏ demo trong phiên; không đặt hàng hay thanh toán. Không phải sản phẩm chính thức của hãng.",
      "tags": [
        "Tay cầm",
        "Carousel vòng tròn",
        "3 ảnh AI"
      ]
    },
    "en": {
      "name": "Dualplay",
      "desc": "A three-concept controller showroom with Genshin Impact first. Manual circular carousel, changing themes, hover, scroll reveals and a six-second product preview. Session demo cart only; no orders or payments. Independent concept, not an official manufacturer product.",
      "tags": [
        "Controllers",
        "Circular carousel",
        "3 AI images"
      ]
    },
    "zh": {
      "name": "Dualplay",
      "desc": "三款概念游戏手柄展厅，默认首先展示原神设计。支持点击或滑动的环形轮播、主题变色、悬停、滚动渐显与六秒产品预览。仅含会话演示购物车，不含下单或支付；非厂商官方产品。",
      "tags": [
        "游戏手柄",
        "环形轮播",
        "3张AI图片"
      ]
    }
  }
},
  t25: {
  "cat": "commerce",
  "version": "1.2.1",
  "badge": "",
  "slug": "galaxy-edge",
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML · CSS · JS"
      ],
      [
        "Gói tải",
        "6 file chính + 1 ảnh WebP"
      ],
      [
        "Tương tác",
        "Hover · Parallax · Scroll reveal"
      ],
      [
        "Nội dung",
        "Điểm đến thiên hà hư cấu"
      ],
      [
        "Hướng dẫn",
        "10 bước · 12 prompt AI"
      ],
      [
        "Giấy phép",
        "Website cá nhân và khách hàng"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML · CSS · JS"
      ],
      [
        "Package",
        "6 core files + 1 WebP image"
      ],
      [
        "Interaction",
        "Hover · Parallax · Scroll reveals"
      ],
      [
        "Content",
        "Fictional galactic destination"
      ],
      [
        "Guide",
        "10 steps · 12 AI prompts"
      ],
      [
        "Licence",
        "Personal and client websites"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML · CSS · JS"
      ],
      [
        "文件包",
        "6个核心文件 + 1张WebP图片"
      ],
      [
        "交互",
        "悬停 · 视差 · 滚动渐显"
      ],
      [
        "内容",
        "虚构银河目的地"
      ],
      [
        "指南",
        "10步骤 · 12个AI提示词"
      ],
      [
        "授权",
        "个人与客户网站"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Galaxy Edge",
      "desc": "Landing page du lịch thiên hà với ảnh điện ảnh tự tạo, tiêu đề lớn, ánh động cơ cyan, hover và parallax khi cuộn. Nội dung điểm đến và gói du lịch là minh hoạ; các CTA dẫn tới mục thật trên trang, không có đặt vé hay thanh toán. HTML/CSS/JS thuần, hướng dẫn 10 bước và 12 prompt AI.",
      "tags": [
        "Du lịch",
        "Điện ảnh",
        "Parallax"
      ]
    },
    "en": {
      "name": "Galaxy Edge",
      "desc": "A cinematic galactic travel landing page with original AI artwork, oversized type, cyan engine glow, hover and scroll parallax. Fictional destinations and illustrative packages; working section links with no booking or payment service. Plain HTML/CSS/JS, ten setup steps and twelve AI prompts.",
      "tags": [
        "Travel",
        "Cinematic",
        "Parallax"
      ]
    },
    "zh": {
      "name": "Galaxy Edge",
      "desc": "电影感银河旅行页面，包含原创AI背景、大字标题、青色引擎光效、悬停与滚动视差。目的地和旅行套餐为示例；按钮链接真实页面区块，不含预订或支付服务。纯HTML/CSS/JS，附十个设置步骤与十二个AI提示词。",
      "tags": [
        "旅行",
        "电影感",
        "视差"
      ]
    }
  }
},
  t26: {
  "cat": "commerce",
  "version": "1.2.1",
  "badge": "",
  "slug": "aerox-studio",
  "specs": {
    "vi": [
      [
        "Định dạng",
        "HTML · CSS · JS"
      ],
      [
        "Gói tải",
        "6 file chính + 7 ảnh WebP"
      ],
      [
        "Showroom",
        "5 lựa chọn · 3 kiểu xe concept"
      ],
      [
        "Chuyển cảnh",
        "Carousel thủ công · 1,1 giây"
      ],
      [
        "Hướng dẫn",
        "10 bước · 12 prompt AI"
      ],
      [
        "Giấy phép",
        "Website cá nhân và khách hàng"
      ]
    ],
    "en": [
      [
        "Format",
        "HTML · CSS · JS"
      ],
      [
        "Package",
        "6 core files + 7 WebP images"
      ],
      [
        "Showroom",
        "5 choices · 3 concept bike styles"
      ],
      [
        "Transition",
        "Manual carousel · 1.1 seconds"
      ],
      [
        "Guide",
        "10 steps · 12 AI prompts"
      ],
      [
        "Licence",
        "Personal and client websites"
      ]
    ],
    "zh": [
      [
        "格式",
        "HTML · CSS · JS"
      ],
      [
        "文件包",
        "6个核心文件 + 7张WebP图片"
      ],
      [
        "展厅",
        "5种选择 · 3款概念车型"
      ],
      [
        "转场",
        "手动循环轮播 · 1.1秒"
      ],
      [
        "指南",
        "10步骤 · 12个AI提示词"
      ],
      [
        "授权",
        "个人与客户网站"
      ]
    ]
  },
  "copy": {
    "vi": {
      "name": "Aerox Studio",
      "desc": "Showroom xe máy xanh đen với 5 lựa chọn xe/màu, ảnh tự tạo tách nền và carousel trượt vòng lặp 1,1 giây chỉ chạy khi bấm. Có gallery, phóng lớn ảnh, hover và scroll reveal. Giá và mẫu xe là concept minh hoạ; không có đặt xe hoặc thanh toán. Nhận diện bên thứ ba cần thay theo thương hiệu của khách.",
      "tags": [
        "Xe máy",
        "Showroom",
        "Carousel"
      ]
    },
    "en": {
      "name": "Aerox Studio",
      "desc": "A dark green motorcycle showroom with five bike/colour choices, original cutout artwork and a looping 1.1-second manual carousel. Gallery, image zoom, hover and scroll reveals. Illustrative concept models and prices; no vehicle ordering or payments. Replace third-party branding for your own business.",
      "tags": [
        "Motorcycles",
        "Showroom",
        "Carousel"
      ]
    },
    "zh": {
      "name": "Aerox Studio",
      "desc": "深绿色摩托车展厅，含五种车型/颜色、原创透明背景图片及1.1秒手动循环轮播。提供图库、图片放大、悬停和滚动渐显。车型与价格为概念示例，不含订车或支付；使用前更换第三方品牌标识。",
      "tags": [
        "摩托车",
        "展厅",
        "轮播"
      ]
    }
  }
},

  t13: {
    slug: 'crimson-folio', cat: 'portfolio', version: '1.0.2',
    badge: '',
    specs: {
      vi: [['Định dạng', 'HTML · CSS · JS thuần'], ['Trong gói', '6 file chính + 2 ảnh WebP'], ['Khổ đã kiểm tra', '320 · 375 · 820 · 1440 px'], ['Tài liệu', '10 bước · 12 prompt AI'], ['Giấy phép', 'Website cá nhân và khách hàng'], ['Liên hệ trong mẫu', 'Email và QR; không gửi form']],
      en: [['Format', 'Plain HTML · CSS · JS'], ['Package', '6 core files + 2 WebP images'], ['Tested widths', '320 · 375 · 820 · 1440 px'], ['Documentation', '10 steps · 12 AI prompts'], ['Licence', 'Personal and client websites'], ['Template contact', 'Email and QR; no form submission']],
      zh: [['格式', '纯 HTML · CSS · JS'], ['文件包', '6 个核心文件 + 2 张 WebP 图片'], ['已测试宽度', '320 · 375 · 820 · 1440 px'], ['文档', '10 个步骤 · 12 个 AI 提示词'], ['授权', '个人与客户网站'], ['模板联系', '邮件和二维码；不含表单提交']],
    },
    copy: {
      vi: { name: 'Crimson Folio', desc: 'Giao diện portfolio cho designer độc lập: hero đỏ rượu vang với chân dung chồng chữ lớn, giới thiệu, quy trình sáu bước, bốn concept dự án và liên hệ email với QR. HTML/CSS/JS thuần, hai ảnh WebP cục bộ, menu mobile và hiệu ứng hiện dần. Không kèm backend hay gửi form.', tags: ['Portfolio', 'Designer', 'Editorial'] },
      en: { name: 'Crimson Folio', desc: 'An independent designer portfolio with a burgundy portrait-and-type hero, about section, six-step process, four project concepts and email contact with QR codes. Plain HTML/CSS/JS, two local WebP images, mobile navigation and finite scroll reveals. No backend or form submission.', tags: ['Portfolio', 'Designer', 'Editorial'] },
      zh: { name: 'Crimson Folio', desc: '独立设计师作品集模板：酒红色肖像与大字首屏、个人介绍、六步流程、四个概念项目及带二维码的邮件联系。纯 HTML/CSS/JS、两张本地 WebP 图片、移动导航与有限时长渐显动画。不含后端或表单提交。', tags: ['作品集', '设计师', '杂志风'] },
    },
  },
  t16: {
    slug: 'mint-atlas', cat: 'portfolio', version: '1.0.0', badge: '',
    specs: {
      vi: [['Định dạng', 'HTML · CSS · JS thuần'], ['Trong gói', '6 file chính + 3 ảnh WebP original'], ['Thiết kế', 'Xanh bạc hà · Nhân vật nổi khỏi banner'], ['Tương tác', 'Kỹ năng mở rộng · Xem artwork · Menu mobile'], ['Tài liệu', '10 bước · 12 prompt AI · Giấy phép thương mại'], ['Nội dung', 'Nhân vật và chỉ số hư cấu; không backend']],
      en: [['Format', 'Plain HTML · CSS · JS'], ['Package', '6 core files + 3 original WebP images'], ['Design', 'Mint palette · Layered character hero'], ['Interactions', 'Expandable abilities · Full artwork · Mobile menu'], ['Documentation', '10 steps · 12 AI prompts · Commercial licence'], ['Content', 'Fictional character and scores; no backend']],
      zh: [['格式', '纯 HTML · CSS · JS'], ['文件包', '6 个核心文件 + 3 张原创 WebP 图片'], ['设计', '薄荷绿 · 突出边框的角色首屏'], ['交互', '可展开技能 · 完整插画 · 移动菜单'], ['文档', '10 个步骤 · 12 个 AI 提示词 · 商业许可'], ['内容', '虚构角色与数值；不含后端']],
    },
    copy: {
      vi: { name: 'Mint Atlas', desc: 'Giao diện hồ sơ nhân vật anime xanh bạc hà với nhân vật original nổi khỏi banner, ba kỹ năng mở rộng, bảng chỉ số và thư viện artwork nhà kính/đêm sao. Ba ảnh AI WebP cục bộ, HTML/CSS/JS dễ sửa, hướng dẫn 10 bước và 12 prompt AI, giấy phép dùng website thương mại. Nhân vật và chỉ số hư cấu; không kèm backend, đăng nhập hoặc game service.', tags: ['Hồ sơ nhân vật', 'Anime original', 'Artwork'] },
      en: { name: 'Mint Atlas', desc: 'A mint-and-slate anime character dossier with an original explorer rising above the hero, three expandable abilities, concept statistics and glasshouse/starlight artwork. Three local AI WebP images, editable HTML/CSS/JS, ten setup steps, twelve AI prompts and a commercial website licence. Fictional character and scores; no backend, accounts or game services.', tags: ['Character dossier', 'Original anime', 'Artwork'] },
      zh: { name: 'Mint Atlas', desc: '薄荷绿与深灰配色的动漫角色档案：突出首屏边框的原创探险者、三个可展开技能、概念属性图表及温室/星夜插画。包含三张本地 AI WebP 图片、可编辑的 HTML/CSS/JS、十个设置步骤、十二个 AI 提示词和商业网站许可。角色与数值为虚构内容，不含后端、账号或游戏服务。', tags: ['角色档案', '原创动漫', '插画'] },
    },
  },
  t17: {
    slug: 'melt-muse', cat: 'portfolio', version: '1.1.0', badge: '',
    specs: {
      vi: [['Định dạng', 'HTML · CSS · JS thuần'], ['Trong gói', '6 file chính + 3 ảnh WebP'], ['Thiết kế', 'Editorial · Trắng xám · Đỏ cherry'], ['Tài liệu', '10 bước · 12 prompt AI'], ['Giấy phép', 'Website cá nhân, thương mại và khách hàng'], ['Liên hệ', 'Email; không backend hoặc gửi form']],
      en: [['Format', 'Plain HTML · CSS · JS'], ['Package', '6 core files + 3 WebP images'], ['Design', 'Editorial · Paper white · Cherry red'], ['Documentation', '10 steps · 12 AI prompts'], ['Licence', 'Personal, commercial and client websites'], ['Contact', 'Email; no backend or form submission']],
      zh: [['格式', '纯 HTML · CSS · JS'], ['文件包', '6 个核心文件 + 3 张 WebP 图片'], ['设计', '杂志风 · 纸白色 · 樱桃红'], ['文档', '10 个步骤 · 12 个 AI 提示词'], ['授权', '个人、商业与客户网站'], ['联系', '邮件；不含后端或表单提交']],
    },
    copy: {
      vi: { name: 'Melt Muse', desc: 'Portfolio thời trang và studio sáng tạo với chữ lớn, thẻ tim đỏ, nét vẽ tay và collage chân dung nghiêng. Ba ảnh AI WebP cục bộ, menu mobile, hiệu ứng hiện dần hữu hạn và liên hệ email. Kèm mã nguồn dễ sửa, giấy phép thương mại, 10 bước hướng dẫn và 12 prompt AI. Không kèm backend hay gửi form.', tags: ['Portfolio', 'Thời trang', 'Editorial'] },
      en: { name: 'Melt Muse', desc: 'A fashion and creative studio portfolio with oversized typography, a red heart note, hand-drawn details and tilted portrait collages. Three local AI WebP images, mobile navigation, finite entrance motion and email contact. Includes editable source, a commercial licence, ten setup steps and twelve AI prompts. No backend or form submission.', tags: ['Portfolio', 'Fashion', 'Editorial'] },
      zh: { name: 'Melt Muse', desc: '时尚与创意工作室作品集，包含大字排版、红心卡片、手绘细节和倾斜肖像拼贴。三张本地 AI WebP 图片、移动导航、有限时长渐显动画与邮件联系。附可编辑源码、商业许可、十个设置步骤和十二个 AI 提示词。不含后端或表单提交。', tags: ['作品集', '时尚', '杂志风'] },
    },
  },
  t18: {
    slug: 'apartment-flow', cat: 'commerce', version: '1.0.0', badge: '',
    specs: {
      vi: [['Định dạng', 'HTML · CSS · JS thuần'], ['Background', '240 frame WebP · 1920×1080'], ['Tương tác', 'Cuộn hai chiều · 4 chương'], ['Thiết kế', 'Glass · Lumière Residence'], ['Nội dung', 'Căn hộ AI minh họa'], ['Trong gói', '247 file · 10 bước · 12 prompt AI']],
      en: [['Format', 'Plain HTML · CSS · JS'], ['Background', '240 WebP frames · 1920×1080'], ['Interaction', 'Two-way scrolling · 4 chapters'], ['Design', 'Glass · Lumière Residence'], ['Content', 'Illustrative AI apartment'], ['Package', '247 files · 10 steps · 12 AI prompts']],
      zh: [['格式', '纯 HTML · CSS · JS'], ['背景', '240 帧 WebP · 1920×1080'], ['交互', '双向滚动 · 4 个章节'], ['设计', '毛玻璃 · Lumière Residence'], ['内容', 'AI 公寓示意'], ['文件包', '247 个文件 · 10 个步骤 · 12 个 AI 提示词']],
    },
    copy: {
      vi: { name: 'Apartment Flow', desc: 'Giao diện giới thiệu căn hộ Lumière Residence với thẻ glass và camera đi từ cửa vào phòng khách, bếp, phòng ngủ theo cuộn. Chuỗi 240 frame từ video AI, điều hướng 4 chương và dialog thông tin demo. Không kèm đặt lịch hay backend. Kèm giấy phép thương mại và hướng dẫn tùy chỉnh.', tags: ['Căn hộ', 'Glass', 'Scroll animation'] },
      en: { name: 'Apartment Flow', desc: 'A glass apartment presentation for Lumière Residence. Scroll through a continuous entrance, living room, kitchen and bedroom camera journey with 240 AI video frames, four chapters and a demo information dialog. No booking or backend. Includes a commercial licence and customisation guide.', tags: ['Apartment', 'Glass', 'Scroll animation'] },
      zh: { name: 'Apartment Flow', desc: 'Lumière Residence 公寓毛玻璃展示页面：随滚动连续游览入口、客厅、厨房和卧室。包含 AI 视频生成的 240 帧、四个章节与演示说明弹窗。不含预约或后端。包含商业许可与定制指南。', tags: ['公寓', '毛玻璃', '滚动动画'] },
    },
  },
  t14: {
    slug: 'lingoglass', cat: 'education', group: 'agent', version: '1.0.1',
    specs: {
      vi: [['Định dạng', 'Ứng dụng Electron · React · TypeScript'], ['Nền tảng', 'Windows / macOS'], ['Học tập', 'A-B Repeat · Tra từ · Shadowing'], ['Trong gói', 'Mã nguồn và tài liệu LingoGlass']],
      en: [['Format', 'Electron app · React · TypeScript'], ['Platform', 'Windows / macOS'], ['Learning', 'A-B Repeat · Dictionary · Shadowing'], ['Package', 'LingoGlass source and documentation']],
      zh: [['格式', 'Electron 应用 · React · TypeScript'], ['平台', 'Windows / macOS'], ['学习', 'A-B 复读 · 查词 · 跟读'], ['文件包', 'LingoGlass 源码和文档']],
    },
    copy: {
      vi: { name: 'LingoGlass Player', desc: 'Ứng dụng học ngoại ngữ qua video và podcast: phụ đề tương tác, lặp câu A-B, tra từ điển và luyện nói Shadowing. Giao diện kính mờ, trình phát nổi và lưu dữ liệu học tập cục bộ. Kèm mã nguồn và hướng dẫn ứng dụng.', tags: ['Desktop App', 'Học ngoại ngữ', 'A-B Repeat'] },
      en: { name: 'LingoGlass Player', desc: 'A desktop language-learning player for videos and podcasts, with interactive subtitles, A-B repeat, dictionary lookup and shadowing practice. Glass interface, floating player controls and local learning storage. Includes app source and documentation.', tags: ['Desktop App', 'Language learning', 'A-B Repeat'] },
      zh: { name: 'LingoGlass 播放器', desc: '用于视频与播客外语学习的桌面播放器，支持交互字幕、A-B 复读、查词和跟读练习。毛玻璃界面、悬浮播放器控件与本地学习记录，附应用源码和文档。', tags: ['桌面应用', '外语学习', 'A-B 复读'] },
    },
  },
  t21: {
    slug: 'music-app', cat: 'entertainment', version: '1.0.0',
    specs: {
      vi: [['Định dạng', 'HTML/CSS/JavaScript thuần'], ['Trong gói', '12 file, 5 ảnh WebP và 1 WAV gốc'], ['Âm thanh', 'Một bản demo tổng hợp 3:09 cho mọi bài'], ['Tương tác', 'Tìm kiếm, phát, seek, volume, yêu thích và theo dõi trong phiên'], ['Tài liệu', '10 bước, 12 prompt AI, giấy phép Forge zone'], ['Phạm vi', 'Không tài khoản, backend hoặc streaming']],
      en: [['Format', 'Plain HTML/CSS/JavaScript'], ['Package', '12 files, 5 WebP images and 1 original WAV'], ['Audio', 'One original 3:09 synthesized demo for every selection'], ['Interaction', 'Search, playback, seek, volume, session favourites and follow'], ['Documentation', '10 steps, 12 AI prompts, Forge zone licence'], ['Scope', 'No accounts, backend or streaming']],
      zh: [['格式', '纯 HTML/CSS/JavaScript'], ['文件包', '12 个文件、5 张 WebP 与 1 个原创 WAV'], ['音频', '所有选择播放同一个 3:09 原创合成示例'], ['交互', '搜索、播放、进度、音量、会话收藏与关注'], ['文档', '10 个步骤、12 个 AI 提示词与 Forge zone 许可'], ['范围', '不含账号、后端或流媒体']],
    },
    copy: {
      vi: { name: 'Music App', desc: 'Giao diện âm nhạc retro nền kem, coral và cobalt: playlist, album, hồ sơ nghệ sĩ, trình phát và thư viện. Năm ảnh tự tạo; âm thanh demo gốc 3:09, tìm kiếm cục bộ, yêu thích và theo dõi trong phiên. Reveal theo cuộn hữu hạn; không backend, tài khoản hoặc streaming.', tags: ['Âm nhạc', 'Retro', 'Ảnh tự tạo'] },
      en: { name: 'Music App', desc: 'A cream, coral and cobalt retro music interface with playlist, album, artist, player and library cards. Five original generated images, a 3:09 original audio demo, local search and session favourites/follow. Finite scroll reveals; no backend, accounts or streaming.', tags: ['Music', 'Retro', 'Original imagery'] },
      zh: { name: 'Music App', desc: '奶油白、珊瑚色与钴蓝复古音乐界面，包含播放列表、专辑、艺人、播放器与音乐库。五张原创生成图片、3:09 原创示例音频、本地搜索及会话收藏与关注。有限滚动渐显，不含后端、账号或流媒体。', tags: ['音乐', '复古', '原创图片'] },
    },
  },

  t20: {
    slug: 'laila', cat: 'portfolio', version: '1.0.0',
    specs: {
      vi: [['Định dạng', 'HTML, CSS và JavaScript thuần'], ['Trong gói', '6 file chính và 1 ảnh WebP gốc'], ['Thiết kế', 'Hồng neon, xanh đen, chân dung kimono'], ['Tương tác', 'Menu mobile, dự án mở rộng, reveal hữu hạn'], ['Tài liệu', '10 bước, 12 prompt AI, giấy phép thương mại'], ['Liên hệ', 'Email; không backend hoặc gửi form']],
      en: [['Format', 'Plain HTML, CSS and JavaScript'], ['Package', '6 core files and 1 original WebP portrait'], ['Design', 'Neon pink, navy and kimono portrait'], ['Interactions', 'Mobile menu, expandable projects, finite reveal'], ['Documentation', '10 steps, 12 AI prompts, commercial licence'], ['Contact', 'Email; no backend or form submission']],
      zh: [['格式', '纯 HTML、CSS 与 JavaScript'], ['文件包', '6 个核心文件与 1 张原创 WebP 肖像'], ['设计', '霓虹粉、深蓝与和服肖像'], ['交互', '移动菜单、可展开项目、有限渐显动画'], ['文档', '10 个步骤、12 个 AI 提示词与商业许可'], ['联系', '邮件；不含后端或表单提交']],
    },
    copy: {
      vi: { name: 'Laila', desc: 'Portfolio cho developer và designer sáng tạo theo phong cách hồng neon và xanh đen: chân dung kimono tự tạo, quạt hồng, hoa trang trí, giới thiệu, lộ trình, kỹ năng và ba concept dự án mở rộng. Menu mobile, reveal hữu hạn mặc định bật và liên hệ email. Mã HTML/CSS/JS dễ sửa, 10 bước hướng dẫn và 12 prompt AI; không backend, gửi form hoặc tải CV PDF.', tags: ['Portfolio', 'Hồng neon', 'Chân dung gốc'] },
      en: { name: 'Laila', desc: 'A pink and navy creative developer portfolio with an original kimono portrait, folding fan, blossom details, about, journey, skills and three expandable project concepts. Mobile navigation, finite entrances and email contact. Editable HTML/CSS/JS, ten setup steps and twelve AI prompts; no backend, form submission or PDF résumé download.', tags: ['Portfolio', 'Neon pink', 'Original portrait'] },
      zh: { name: 'Laila', desc: '粉色与深蓝的创意开发者作品集，包含原创和服肖像、折扇、花朵装饰、个人介绍、学习历程、技能和三个可展开项目概念。移动导航、有限渐显动画与邮件联系。可编辑 HTML/CSS/JS、十个设置步骤和十二个 AI 提示词；不含后端、表单提交或 PDF 简历下载。', tags: ['作品集', '霓虹粉', '原创肖像'] },
    },
  },


  t19: {
    slug: 'velora', cat: 'commerce', version: '1.3.0',
    specs: {
      vi: [['Định dạng', 'HTML · CSS · JS thuần'], ['Trong gói', '9 file · SVG nội tuyến'], ['Sản phẩm', '3 mẫu xe · 6 màu khung'], ['Tương tác', 'Carousel · Chi tiết · Cấu hình riêng từng xe'], ['Tài liệu', '10 bước · 12 prompt AI · Giấy phép thương mại'], ['Liên hệ', 'COD sau cấu hình; không kèm tồn kho']],
      en: [['Format', 'Plain HTML · CSS · JS'], ['Package', '9 files · Inline SVG'], ['Products', '3 bikes · 6 frame finishes'], ['Interactions', 'Carousel · Details · Per-bike configuration'], ['Documentation', '10 steps · 12 AI prompts · Commercial licence'], ['Contact', 'COD setup; no inventory backend']],
      zh: [['格式', '纯 HTML · CSS · JS'], ['文件包', '6 个文件 · 内联 SVG'], ['产品', '3 款车辆 · 6 种车架配色'], ['交互', '轮播 · 详情 · 每辆车独立配置'], ['文档', '10 个步骤 · 12 个 AI 提示词 · 商业许可'], ['联系', 'COD 配置；不含库存后台']],
    },
    copy: {
      vi: { name: 'Velora', desc: "Showroom xe đạp gấp, ba mẫu, sáu màu khung và cấu hình riêng từng xe. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Xe đạp', 'Chuyển sản phẩm', '6 màu khung'] },
      en: { name: 'Velora', desc: "A folding-bike showroom with three models, six finishes and per-bike configuration. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Bicycles', 'Product transitions', '6 finishes'] },
      zh: { name: 'Velora', desc: "折叠自行车展示店，含三款车型、六种颜色与独立配置。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['自行车', '产品转场', '6种配色'] },
    },
  },

  t22: {
    slug: 'kinetiq', cat: TEMPLATE_CATEGORIES.kinetiq,
    access: 'free',
    copy: {
      vi: { name: 'Kinetiq', desc: 'Giao diện giới thiệu hệ truyền động và linh kiện robot công nghiệp: minh họa cơ khí, danh mục hệ thống và CTA liên hệ. Không kèm thanh toán hoặc quản lý đơn hàng.', tags: ['Công nghiệp', 'Linh kiện', 'Giới thiệu sản phẩm'] },
      en: { name: 'Kinetiq', desc: 'An industrial actuation and robotics component showcase with mechanical illustrations, system listings and an enquiry CTA. No checkout or order backend.', tags: ['Industrial', 'Components', 'Product showcase'] },
      zh: { name: 'Kinetiq', desc: '工业传动与机器人零件展示模板，包含机械插图、系统列表与联系入口。不含支付或订单后台。', tags: ['工业', '零件', '产品展示'] },
    },
  },
  t23: {
    slug: 'watchroom', cat: TEMPLATE_CATEGORIES.watchroom, version: '1.3.0',
    copy: {
      vi: { name: 'Watchroom', desc: "Showroom đồng hồ nền tối, ba mẫu và carousel chuyển động. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Đồng hồ', 'Showroom', 'Carousel'] },
      en: { name: 'Watchroom', desc: "A dark watch showroom with three models and an animated carousel. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Watches', 'Showroom', 'Carousel'] },
      zh: { name: 'Watchroom', desc: "深色腕表展示店，含三款腕表与动画轮播。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['手表', '展厅', '轮播'] },
    },
  },
  t15: {
    slug: 'shirtline', cat: TEMPLATE_CATEGORIES.shirtline,
 version: '1.2.0',
    copy: {
      vi: { name: 'Shirtline', desc: "Showroom năm mẫu sơ mi, vòng quay oval tự động và chọn size. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Áo sơ mi', 'Showroom', 'Carousel'] },
      en: { name: 'Shirtline', desc: "A five-shirt showroom with an automatic oval orbit and size selection. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Shirts', 'Showroom', 'Carousel'] },
      zh: { name: 'Shirtline', desc: "五款衬衫展示店，含自动椭圆轮播与尺码选择。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['衬衫', '展厅', '轮播'] },
    },
  },
  t24: {
    slug: 'yellow-beast', cat: TEMPLATE_CATEGORIES['yellow-beast'], version: '1.0.0',
    copy: {
      vi: { name: 'The Yellow Beast', desc: 'Showroom siêu xe 2018 Porsche 911 Turbo S Exclusive Series: phối màu vàng kim loại ấn tượng, chuyển đổi 3 góc nhìn camera mượt mà, đồng hồ đo vòng tua tương tác, mô phỏng âm thanh động cơ Flat-6 và đăng ký VIP allocation. Đầy đủ animation chuyển cảnh và scroll.', tags: ['Siêu xe', 'Porsche', 'Animation', 'Showroom'] },
      en: { name: 'The Yellow Beast', desc: 'A bespoke 2018 Porsche 911 Turbo S Exclusive Series supercar showroom: Golden Yellow Metallic styling, smooth 3-perspective camera switcher, interactive revving tachometer, synthetic Flat-6 exhaust audio, and VIP allocation pre-order. Complete with scroll animations and cinematic transitions.', tags: ['Supercar', 'Porsche', 'Animation', 'Showroom'] },
      zh: { name: 'The Yellow Beast', desc: '2018 保时捷 911 Turbo S Exclusive Series 专属定制超级跑车展厅：耀眼金属金黄配色、丝滑三视角相机切换、交互式转速表轰油门、合成水平对置六缸排气声浪及 VIP 预订。具备完整的滚动渐显与电影级转场动效。', tags: ['超级跑车', '保时捷', '动画', '展厅'] },
    },
  },
  t12: {
    slug: 'novatrend', cat: TEMPLATE_CATEGORIES['novatrend'], version: '1.2.0',
    copy: {
      vi: { name: 'NovaTrend', desc: "Cửa hàng đa ngành với tìm kiếm, lọc và giỏ lưu trên thiết bị. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['E-Commerce', 'Thời trang', 'Giỏ hàng', 'Animation'] },
      en: { name: 'NovaTrend', desc: "A multi-category storefront with search, filters and a persistent local cart. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['E-Commerce', 'Fashion', 'Cart', 'Animation'] },
      zh: { name: 'NovaTrend', desc: "多品类商店，含搜索、筛选与本地购物车。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['电子商务', '时尚', '购物车', '动画'] },
    },
  },
  t11: {
    slug: 'diginest', cat: TEMPLATE_CATEGORIES['diginest'], version: '1.3.0',
    copy: {
      vi: { name: 'DigiNest', desc: "Cửa hàng công nghệ tông teal–kem–cam, sáu sản phẩm và giỏ chuyển động. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Cửa hàng công nghệ', 'Giỏ hàng', 'Animation'] },
      en: { name: 'DigiNest', desc: "A teal, cream and orange technology store with six products and an animated cart. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Technology store', 'Local cart', 'Animation'] },
      zh: { name: 'DigiNest', desc: "青绿、奶油和橙色科技商店，含六款产品与动画购物车。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['科技商店', '本地购物车', '动画'] },
    },
  },
  t10: {
    slug: 'soniq', cat: TEMPLATE_CATEGORIES['soniq'], video: true, version: '1.1.0',
    copy: {
      vi: { name: 'Soniq', desc: "Cửa hàng tai nghe pastel, chọn màu và carousel chuyển hai chiều. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Tai nghe', 'Pastel', 'Giỏ chọn màu'] },
      en: { name: 'Soniq', desc: "A pastel headphone store with colour selection and a directional carousel. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Headphones', 'Pastel', 'Colour picker'] },
      zh: { name: 'Soniq', desc: "柔和色耳机商店，含配色选择与双向轮播。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['耳机', '粉彩', '配色选择'] },
    },
  },
  t9: {
    slug: 'auralis', cat: TEMPLATE_CATEGORIES['auralis'], video: true, version: '1.3.0',
    copy: {
      vi: { name: 'Auralis', desc: "Showroom tai nghe tím–cyan với carousel ba mẫu và chuyển cảnh theo cuộn. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Tai nghe', 'Scroll animation', 'Ảnh tự tạo'] },
      en: { name: 'Auralis', desc: "A violet–cyan earbud showroom with a three-model carousel and scroll transitions. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Audio', 'Scroll animation', 'Original imagery'] },
      zh: { name: 'Auralis', desc: "紫青色耳机展示店，含三款轮播与滚动转场。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['耳机', '滚动动画', '原创图片'] },
    },
  },
  t1: {
    slug: 'japan-trails', cat: TEMPLATE_CATEGORIES['japan-trails'],
    access: 'free',
    copy: {
      vi: { name: 'Japan Trails', desc: 'Giao diện du lịch Nhật Bản phong cách điện ảnh: ảnh Phú Sĩ và chùa lúc bình minh, thẻ kính mờ, hành trình và phố Kyoto. CTA liên hệ qua email.', tags: ['Du lịch Nhật Bản', 'Cinematic', 'Kính mờ'] },
      en: { name: 'Japan Trails', desc: 'A cinematic Japan travel template with Fuji sunrise photography, frosted-glass cards, journey ideas, Kyoto imagery and an email enquiry.', tags: ['Japan travel', 'Cinematic', 'Frosted glass'] },
      zh: { name: 'Japan Trails', desc: '电影感日本旅游模板：富士山日出照片、磨砂玻璃卡片、行程灵感、京都街景与邮件咨询入口。', tags: ['日本旅行', '电影感', '磨砂玻璃'] },
    },
  },
  t2: {
    slug: 'tidal',
    cat: TEMPLATE_CATEGORIES['tidal'],
    copy: {
      vi: {
        name: 'Tidal',
        desc: 'Trang nền tối kính mờ cho tổ chức phi lợi nhuận và dự án nghiên cứu: viền neon, khối số liệu, thẻ chương trình.',
        tags: ['Kính mờ', 'Nền tối', 'Neon'],
      },
      en: {
        name: 'Tidal',
        desc: 'A dark, frosted-glass page for non-profits and research projects: neon edges, a figures panel, programme cards.',
        tags: ['Glassmorphism', 'Dark', 'Neon'],
      },
      zh: {
        name: 'Tidal',
        desc: '面向公益组织与研究项目的深色毛玻璃页面：霓虹描边、数据面板、项目卡片。',
        tags: ['毛玻璃', '深色', '霓虹'],
      },
    },
  },

  t3: {
    slug: 'keystead',
    cat: TEMPLATE_CATEGORIES['keystead'],
    copy: {
      vi: {
        name: 'Keystead',
        desc: 'Trang cho thuê nhà và căn hộ: hero ảnh phố lúc hoàng hôn, thanh duyệt nhanh dẫn tới từng mục, sáu tin nhà có ảnh, giá và ngày trống, khu vực, quy trình thuê và CTA đặt lịch xem qua email. Không có tìm kiếm hay cơ sở dữ liệu thật.',
        tags: ['Bất động sản', 'Cho thuê', 'Ảnh gốc'],
      },
      en: {
        name: 'Keystead',
        desc: 'A homes and rentals page: a dusk street-photo hero, a browse bar linking to each section, six photo listing cards with rent and availability, neighbourhoods, a renting guide and an email viewing CTA. No live search or listings database.',
        tags: ['Real estate', 'Rentals', 'Original imagery'],
      },
      zh: {
        name: 'Keystead',
        desc: '房屋与公寓租赁页面：黄昏街景首屏、链接到各版块的快速浏览栏、六个带照片、租金和入住日期的房源卡片、街区介绍、租房流程以及邮件预约看房入口。不含实时搜索或房源数据库。',
        tags: ['房地产', '租赁', '原创图片'],
      },
    },
  },
  t4: {
    slug: 'solenne', cat: TEMPLATE_CATEGORIES['solenne'],
 version: '2.1.0',
    copy: {
      vi: { name: 'Solenne', desc: "Giao diện skincare tông kem và hồng đất, ảnh sản phẩm gốc và bộ sưu tập. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Skincare', 'Editorial', 'Ảnh sản phẩm'] },
      en: { name: 'Solenne', desc: "An ivory and rose skincare store with original product imagery and a collection. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Skincare', 'Editorial', 'Product photography'] },
      zh: { name: 'Solenne', desc: "奶油白与玫瑰色护肤商店，含原创产品图与产品系列。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['护肤', '杂志风', '产品摄影'] },
    },
  },
  t5: {
    slug: 'aeris', cat: TEMPLATE_CATEGORIES['aeris'], video: true, version: '1.4.0',
    copy: {
      vi: { name: 'Aeris', desc: "Showroom tai nghe pastel xanh–hồng, ba màu và chương âm thanh theo cuộn. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Tai nghe', 'Chuyển cảnh', 'Ảnh tự tạo'] },
      en: { name: 'Aeris', desc: "A pastel blue–pink headphone showroom with three colourways and a scroll sound story. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Headphones', 'Transitions', 'Original imagery'] },
      zh: { name: 'Aeris', desc: "粉蓝色耳机展示店，含三种配色与滚动声音章节。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['耳机', '转场动画', '原创图片'] },
    },
  },
  t6: {
    slug: 'vybe', cat: TEMPLATE_CATEGORIES['vybe'], video: false,
 version: '1.1.0',
    copy: {
      vi: { name: 'VYBE', desc: "Cửa hàng streetwear coral với năm mẫu áo, chọn size và chuyển sản phẩm Morge. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Streetwear', 'Morge', '5 mẫu áo'] },
      en: { name: 'VYBE', desc: "A coral streetwear store with five pieces, size selection and Morge transitions. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Streetwear', 'Morge', '5 pieces'] },
      zh: { name: 'VYBE', desc: "珊瑚色街头服饰店，含五款服饰、尺码选择与 Morge 转场。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['街头服饰', 'Morge', '5款服饰'] },
    },
  },
  t7: {
    slug: 'astra-interior', cat: TEMPLATE_CATEGORIES['astra-interior'], video: true, version: '2.1.0',
    copy: {
      vi: { name: 'Mellow Coffee', desc: "Cửa hàng cà phê và bánh tông hổ phách, lọc thực đơn và giỏ món. Có giỏ, thông tin giao hàng và COD khi chủ shop kết nối dịch vụ nhận đơn. Kèm hướng dẫn thanh toán online bằng tài khoản riêng; không kèm tồn kho hoặc tài khoản cổng thanh toán.", tags: ['Cà phê & bánh', 'Chuyển cảnh', 'Giỏ chọn món'] },
      en: { name: 'Mellow Coffee', desc: "An amber café and bakery storefront with menu filters and a local bag. Includes a bag, delivery details and COD after the shop connects its order service. Includes guidance for online payments with the merchant’s own account; no inventory backend or gateway account is bundled.", tags: ['Coffee & bakery', 'Motion', 'Local bag'] },
      zh: { name: 'Mellow Coffee', desc: "琥珀色咖啡与烘焙商店，含菜单筛选与购物袋。 包含购物袋、配送信息与 COD；店主连接订单服务后可接单。附自有账户在线支付接入说明，不含库存后台或支付账户。", tags: ['咖啡与烘焙', '动画转场', '本地购物袋'] },
    },
  },
  t8: {
    slug: 'pinehaven', cat: TEMPLATE_CATEGORIES['pinehaven'],
    copy: {
      vi: { name: 'Pinehaven', desc: 'Giao diện nghỉ dưỡng cabin giữa rừng sương: ảnh gốc tự tạo, tiêu đề lớn, thẻ lưu trú nổi và các mục giới thiệu cabin, khung cảnh, trải nghiệm. CTA dẫn đến liên hệ; không có hệ thống đặt phòng.', tags: ['Cabin retreat', 'Ảnh gốc', 'Nghỉ dưỡng'] },
      en: { name: 'Pinehaven', desc: 'A misty forest cabin retreat page with original generated photography, oversized type, a floating stay card and cabin, setting and experience sections. Enquiry CTA; no booking system.', tags: ['Cabin retreat', 'Original imagery', 'Travel'] },
      zh: { name: 'Pinehaven', desc: '森林雾景木屋度假网站模板：原创生成摄影、大标题、悬浮住宿卡片，以及木屋、环境和体验介绍。通过联系入口咨询，不含预订系统。', tags: ['森林木屋', '原创图片', '度假'] },
    },
  },
};

/** Tên file .zip (không đuôi) chứa mẫu này. Mã chưa có mẫu thật thì tìm file
 *  trùng tên mã. */
export function templateSlug(id: string): string {
  return REAL_TEMPLATES[id]?.slug ?? id;
}

/** Ảnh preview theo id ô trong markup ('agentic-tpl-t1' → '/previews/kinetiq.webp').
 *
 *  Mỗi mẫu có hai ô: 'agentic-tpl-*' ở thư viện và trang chi tiết,
 *  'agentic-home-*' ở dải trưng bày trang chủ. Trước đây chỉ khai ô thư viện,
 *  nên mẫu thật đưa lên trang chủ vẫn hiện khung ảnh trống. */
export const REAL_TEMPLATE_PREVIEWS: Record<string, string> = Object.fromEntries(
  Object.entries(REAL_TEMPLATES).flatMap(([id, t]) => [
    [`agentic-tpl-${id}`, `/previews/${t.slug}.webp${t.version ? '?v=' + t.version : ''}`],
    [`agentic-home-${id}`, `/previews/${t.slug}.webp${t.version ? '?v=' + t.version : ''}`],
    ...(t.video ? [
      [`agentic-view-${id}-0`, `/previews/${t.slug}.webp${t.version ? '?v=' + t.version : ''}`],
      [`agentic-view-${id}-1`, `/previews/${t.slug}-tablet.webp${t.version ? '?v=' + t.version : ''}`],
      [`agentic-view-${id}-2`, `/previews/${t.slug}-mobile.webp${t.version ? '?v=' + t.version : ''}`],
    ] : []),
  ])
);

export const REAL_TEMPLATE_VIDEOS: Record<string, string> = Object.fromEntries(
  Object.entries(REAL_TEMPLATES).flatMap(([id, t]) => {
    const recording = (PREVIEW_RECORDINGS as Record<string, { revision: string; productVersion: string; status: string }>)[t.slug];
    // Recording revisions are independent of customer ZIP versions. Do not
    // enable device stills via t.video just because a desktop clip exists.
    if (!recording || recording.status !== 'recorded' || recording.productVersion !== (t.version ?? 'unversioned')) return [];
    const src = `/previews/${t.slug}.mp4?v=${recording.revision}`;
    return [[`agentic-tpl-${id}`, src], [`agentic-home-${id}`, src]];
  })
);
