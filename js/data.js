/*
 * 内容配置文件。
 * 修改这个文件即可更新姓名、身份、简介、联系方式、作品与来源等内容。
 * 注意：请把下面所有示例文字换成你自己的内容。
 */

const SITE_CONFIG = {
  // 姓名（用于首页大字标题，会自动按空格拆成两行）
  name: "Wu Jingning",
  nameZh: "吴京宁",
  // 品牌字母组合（显示在侧栏与页脚，可写成 “AB /GD” 这样的形式）
  monogram: "WJ /NG",
  role: "AI Product Manager",
  roleZh: "AI 产品经理",
  location: "AI Solutions",
  locationZh: "AI 解决方案",
  availability: "Product Design",
  availabilityZh: "产品设计",
  years: "2023 /2026",
  email: "Ning18310889617@163.com",
  footer: "© 2026 Wu Jingning",
  footerZh: "© 2026 吴京宁",

  // 01 Intro —— 封面说明行
  introLede:
    "Cover / a brief overview of my latest projects / a description of my design process / my verticalities / quick links to my contacts /",

  // 01 Intro —— 自我介绍段落
  bio: [
    "I am an AI Product Manager focused on product systems, medical equipment and the relationship between form, function and manufacturing.",
    "I approach each project through research, reduction and precise detailing, using clear constraints as the starting point for meaningful design.",
  ],
  bioZh: [
    "我是一名 AI 产品经理，专注于产品系统、医疗设备，以及形态、功能与制造之间的关系。",
    "我以研究、精简与精确推敲推进每一个项目，用清晰的约束作为有意义设计的起点。",
  ],

  // 02 Work —— 说明文字
  workIntro: "Selected projects /",
  workIntroZh: "精选项目 /",
  workNote:
    "The projects shown here represent my approach to designing product systems and equipment. For confidential work that cannot be published, I am happy to share private outputs on request.",
  workNoteZh:
    "这里展示的项目代表我在产品系统与设备设计上的方法。对于无法公开的保密项目，我很乐意按需私下分享。",

  // 03 About —— 概览行
  aboutLede:
    "Brief description / studies / work path / my design philosophy / quick links to my contacts /",

  // 03 About —— 关于段落
  about: [
    "I base my method on the complexity that each project contains, on its production context and on the simplicity of the solutions that complexity determines.",
    "My practice sits between industrial design, user experience and product systems, with a strong attention to proportion, usability and manufacturing logic.",
  ],

  // 03 About —— 设计流程
  process: [
    {
      num: "/1.0",
      titleZh: "研究",
      title: "Research",
      textZh: "第一阶段定义后续每个选择背后的原因，确立项目的“为什么”，这往往是工作中最被低估的部分。",
      text: "The first phase defines the reasons behind every later choice. It establishes the “why” of the project and is often the most undervalued part of the work.",
    },
    {
      num: "/2.0",
      titleZh: "探索",
      title: "Explore",
      textZh: "我会以不同精细度快速绘制大量草图，不急于评判优劣，目标是在做出决定前穷尽各种可能性。",
      text: "I produce many sketches at different levels of fidelity, quickly and without judging quality too early. The goal is to exhaust the possibilities before making decisions.",
    },
    {
      num: "/3.0",
      titleZh: "定义",
      title: "Define",
      textZh: "这是做选择的阶段。可行性、需求与目标被摆上台面，在确认方向前让想法充分沉淀。",
      text: "This is the phase of choices. Feasibility, requirements and goals are put on the table, and ideas are given time to settle before a direction is confirmed.",
    },
    {
      num: "/4.0",
      titleZh: "测试",
      title: "Test",
      textZh: "测试验证数字产品的可用性，以及图形作品的信息传达清晰度。每轮迭代都在确认或修正前序阶段。",
      text: "Tests validate usability for digital products and the clarity of the message for graphic work. Each iteration confirms or corrects the previous phases.",
    },
  ],

  processQuote:
    "Iteration refines design, a two-way process of feedback and improvement that moves ideas toward their best version.",
  processQuoteZh: "迭代打磨设计，这是反馈与改进的双向过程，让想法走向最佳版本。",

  // 03 About —— 设计理念
  philosophy: [
    "Designing, for me, is finding problems. Problem seeking is underestimated compared to problem solving, yet a problem-based approach is essential for meaningful design.",
    "Limits are the real drivers of good work: a limitless canvas is often harder than a well-defined constraint. The correct definition of a limit is only possible with a correct definition of the problem.",
  ],

  // 04 Contact —— 说明行
  contactLede: "Preferred contact methods /",
  contactLedeZh: "优先联系方式 /",

  // 05 Archive —— 说明行
  archiveLede:
    "Why showing an archive? / Gallery of work done in recent years",

  // 06 Sources —— 说明行
  sourcesLede:
    "Why showing my sources? / Gallery of books and designers that shaped my design philosophy",

  // 06 Sources —— 书目与参考
  sources: [
    { name: "Grid Systems", meta: "Book — Josef Müller-Brockmann" },
    { name: "The Vignelli Canon", meta: "Book — Massimo Vignelli" },
    { name: "Designing Programmes", meta: "Book — Karl Gerstner" },
    { name: "The Elements of Typographic Style", meta: "Book — Robert Bringhurst" },
    { name: "Paul Rand", meta: "Designer" },
    { name: "Wim Crouwel", meta: "Designer" },
  ],

  // 04 Contact —— 社交链接
  socials: [],
};

/*
 * 作品数据。
 * 图片当前使用 picsum.photos 作为占位图，上线前替换为自己的图片路径。
 */
const WORKS = [
  {
    id: "robam-kitchen-appliances",
    title: "ROBAM",
    titleZh: "老板电器",
    category: "AI PRODUCT",
    categoryZh: "AI 产品",
    year: "2025",
    index: "01",
    description:
      "Design research and product transformation for ROBAM, exploring the form-colour-pattern cultural genes of traditional Chinese cooking vessels and translating them into a modern kitchen appliance system. The project builds a cultural gene map from historical utensils and converts it into contemporary form language, colour logic and surface pattern across a coherent appliance family.",
    descriptionZh:
      "为老板电器进行的设计研究与产品转化，探索中国传统炊食器的“形、色、纹”文化基因，并将其转化为现代厨电系统。项目从历史器皿中构建文化基因图谱，并以统一的厨电家族呈现当代造型语言、色彩逻辑与表面纹样。",
    thumb: "assets/projects/robam-kitchen-appliances/gallery-01.jpg",
    hero: "assets/projects/robam-kitchen-appliances/gallery-01.jpg",
    slides: [
      "assets/projects/robam-kitchen-appliances/gallery-06.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-07.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-08.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-09.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-10.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-11.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-01.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-02.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-03.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-04.jpg",
      "assets/projects/robam-kitchen-appliances/gallery-05.jpg",
    ],
    related: ["nice-surgical-stapler", "meikang-pi-family"],
  },
  {
    id: "dream-face",
    title: "Dream Face",
    titleZh: "同花顺",
    category: "AI PRODUCT",
    categoryZh: "AI 产品",
    year: "2025",
    index: "02",
    description:
      "Product and workflow design for Dream Face, Tonghuashun's overseas AI video tool for the European and American markets. The project focuses on the end-to-end creation workflow, which has been launched to production.",
    descriptionZh:
      "Dream Face 是同花顺面向欧美市场的海外 AI 视频产品，项目聚焦端到端的创作工作流设计，该工作流已上线生产环境。",
    thumb: "assets/projects/dream-face/gallery-01.jpg",
    hero: "assets/projects/dream-face/gallery-01.jpg",
    slides: [
      "assets/projects/dream-face/gallery-01.jpg",
      "assets/projects/dream-face/gallery-02.jpg",
      "assets/projects/dream-face/gallery-03.jpg",
      "assets/projects/dream-face/gallery-04.jpg",
      "assets/projects/dream-face/gallery-05.jpg",
      "assets/projects/dream-face/gallery-06.jpg",
    ],
    related: ["robam-kitchen-appliances", "nice-surgical-stapler"],
  },
  {
    id: "news-product-multichannel",
    title: "News Product Multichannel",
    titleZh: "新闻编辑室",
    category: "AI PRODUCT",
    categoryZh: "AI 产品",
    year: "2025",
    index: "03",
    description:
      "An AI-powered workflow that captures trending news, performs safety checks and product decisions, then generates three review-ready publishing packages in parallel for Weibo, Xiaohongshu (RED) and short-video channels.",
    descriptionZh:
      "一个 AI 驱动的工作流：获取热点新闻，完成安全判断与商品决策，并并行生成微博、小红书与短视频三类可审核的发布包。",
    thumb: "assets/projects/news-product-multichannel/gallery-09.jpg",
    hero: "assets/projects/news-product-multichannel/gallery-09.jpg",
    slides: [
      "assets/projects/news-product-multichannel/gallery-01.jpg",
      "assets/projects/news-product-multichannel/gallery-02.jpg",
      "assets/projects/news-product-multichannel/gallery-03.jpg",
      "assets/projects/news-product-multichannel/gallery-04.jpg",
      "assets/projects/news-product-multichannel/gallery-05.jpg",
      "assets/projects/news-product-multichannel/gallery-06.jpg",
      "assets/projects/news-product-multichannel/gallery-07.jpg",
      "assets/projects/news-product-multichannel/gallery-08.jpg",
      "assets/projects/news-product-multichannel/gallery-09.jpg",
      "assets/projects/news-product-multichannel/gallery-10.jpg",
      "assets/projects/news-product-multichannel/gallery-11.jpg",
    ],
    related: ["dream-face", "robam-kitchen-appliances"],
  },
  {
    id: "meikang-pi-family",
    title: "Meikang PI Family",
    titleZh: "美康",
    category: "Industrial Design",
    categoryZh: "工业设计",
    year: "2023",
    index: "04",
    description:
      "PI family appearance design for Meikang Medical's equipment system, unifying eight models — MKL6000, MKL8000, P6000, MS-L8080, MS-2080M, MS-1380, MS-i3080 and MS-i2280 — into a coherent product language across sample handling, pre-processing, refrigeration and expansion interfaces.",
    descriptionZh:
      "美康医疗设备系统的 PI 家族外观设计，将 MKL6000、MKL8000、P6000、MS-L8080、MS-2080M、MS-1380、MS-i3080、MS-i2280 八款机型统一为连贯的产品语言，覆盖样本处理、前处理、冷藏与扩展接口。",
    thumb: "assets/projects/meikang-pi-family/gallery-01.jpg",
    hero: "assets/projects/meikang-pi-family/gallery-01.jpg",
    slides: [
      "assets/projects/meikang-pi-family/gallery-01.jpg",
      "assets/projects/meikang-pi-family/gallery-02.jpg",
      "assets/projects/meikang-pi-family/gallery-03.jpg",
      "assets/projects/meikang-pi-family/gallery-04.jpg",
      "assets/projects/meikang-pi-family/gallery-05.jpg",
      "assets/projects/meikang-pi-family/gallery-06.jpg",
      "assets/projects/meikang-pi-family/gallery-07.jpg",
      "assets/projects/meikang-pi-family/gallery-08.jpg",
      "assets/projects/meikang-pi-family/gallery-09.jpg",
    ],
    related: ["julamei-ultrasound-trolley", "jdw-depilation-trolley"],
  },
  {
    id: "julamei-ultrasound-trolley",
    title: "KINGDOMWAY·AMERICA",
    titleZh: "金达威·超声刀",
    category: "Industrial Design",
    categoryZh: "工业设计",
    year: "2024",
    index: "05",
    description:
      "Industrial design of a medical-aesthetic trolley for Kingdomway's Julamei variable-focus ultrasound system. A single treatment head switches between 2.0mm and 4.5mm depths in precise 0.5mm steps, and the one-person-one-head configuration helps avoid cross-infection. Soft, full-bodied surfaces in powder white and deep grey replace the black-and-white monotony of traditional devices, while a visual touchscreen on the head keeps operation intuitive.",
    descriptionZh:
      "金达威聚拉美变焦超声系统的医美台车工业设计。单个治疗头可在 2.0mm 与 4.5mm 深度之间以 0.5mm 精确切换，一人一头配置有助于避免交叉感染。粉白与深灰的柔和饱满曲面取代传统设备非黑即白的单调，头部的可视化触控屏让操作直观。",
    thumb: "assets/projects/julamei-ultrasound-trolley/gallery-01.jpg",
    hero: "assets/projects/julamei-ultrasound-trolley/gallery-01.jpg",
    slides: [
      "assets/projects/julamei-ultrasound-trolley/gallery-01.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-02.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-03.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-04.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-05.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-06.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-07.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-08.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-09.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-10.jpg",
      "assets/projects/julamei-ultrasound-trolley/gallery-11.jpg",
    ],
    related: ["meikang-pi-family"],
  },
  {
    id: "jdw-depilation-trolley",
    title: "JDW·depilation",
    titleZh: "金达威·脱毛台车",
    category: "Industrial Design",
    categoryZh: "工业设计",
    year: "2025",
    index: "06",
    description:
      "Industrial design of the JDW·depilation medical-aesthetic trolley for Kingdomway, a hair-removal workstation that consolidates the device, touch display, handpiece, power and cable management into a single vertical form. A restrained powder-white and deep-grey palette runs through the housing, handle and base, while ergonomic handpiece docking, an integrated emergency stop and service access keep clinical workflows fast and safe. The project is patent-pending and has not yet been released.",
    descriptionZh:
      "金达威 JDW·depilation 医美脱毛台车的工业设计，将主机、触控屏、手柄、电源与线缆管理整合为简洁的垂直形态。克制的粉白与深灰配色贯穿外壳、手柄与底座；符合人体工学的托架、一体化急停与维修通道保证临床流程快速安全。项目已申请专利，尚未上市。",
    thumb: "assets/projects/jdw-depilation-trolley/gallery-01.jpg",
    hero: "assets/projects/jdw-depilation-trolley/gallery-01.jpg",
    slides: [
      "assets/projects/jdw-depilation-trolley/gallery-01.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-02.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-03.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-04.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-05.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-06.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-07.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-08.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-09.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-10.jpg",
      "assets/projects/jdw-depilation-trolley/gallery-11.jpg",
    ],
    related: ["julamei-ultrasound-trolley", "meikang-pi-family"],
  },
  {
    id: "nice-surgical-stapler",
    title: "NICE Surgical",
    titleZh: "肠胃吻合器",
    category: "Industrial Design",
    categoryZh: "工业设计",
    year: "2025",
    index: "07",
    description:
      "Industrial design of a purse-string stapling device for NICE Surgical's minimally invasive colorectal workflow. The instrument divides the bowel at the proximal and distal resection levels and places a purse-string suture in a single firing, preparing the bowel for intracorporeal anastomosis and natural-orifice extraction without an abdominal incision. The design centres on ergonomic control, clear functional separation and a restrained clinical aesthetic suited to robotic and laparoscopic use.",
    descriptionZh:
      "NICE Surgical 微创结直肠手术中荷包缝合器械的工业设计。器械在近端与远端离断肠管，一次击发完成荷包缝合，为体内吻合与无腹部切口的自然腔道取物做准备。设计以人体工学操控、清晰的功能分区与克制的临床美学为核心，适用于机器人与腹腔镜手术。",
    thumb: "assets/projects/nice-surgical-stapler/gallery-01.png",
    hero: "assets/projects/nice-surgical-stapler/gallery-01.png",
    slides: [
      "assets/projects/nice-surgical-stapler/gallery-01.png",
      "assets/projects/nice-surgical-stapler/gallery-02.png",
      "assets/projects/nice-surgical-stapler/gallery-03.png",
      "assets/projects/nice-surgical-stapler/gallery-04.png",
      "assets/projects/nice-surgical-stapler/gallery-05.png",
    ],
    related: ["jdw-depilation-trolley", "meikang-pi-family"],
  },
];
