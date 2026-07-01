// Alpha 工作台 Demo 演示数据
// 设计哲学：增强人而非替代人；可信任（溯源/核保/触发原因）

export const BRAND = {
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/101165230/GepGmvQ7wmeUjHx6VuAMJu/alpha-logo-v2-XQ7hcBwrPGCTu8BPojStC8.webp",
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/101165230/GepGmvQ7wmeUjHx6VuAMJu/alpha-hero-v2-LEpJt7PwAiUwp9svJ5kuuh.webp",
  cardTexture: "https://d2xsxph8kpxj0f.cloudfront.net/101165230/GepGmvQ7wmeUjHx6VuAMJu/card-texture-5KR4ZdyW2jDaqHyeeipAcE.webp",
  empty: "https://d2xsxph8kpxj0f.cloudfront.net/101165230/GepGmvQ7wmeUjHx6VuAMJu/alpha-empty-XuLMTecaaV9QWyRDy8Jk6M.webp",
};

export const CURRENT_USER = {
  name: "晨雨",
  role: "解决方案岗",
  erp: "chenyu40",
  scope: "运动户外 / 家用电器",
};

// 顶部指标概览（北极星 + 关键经营指标）
export const KPIS = [
  { key: "premium", label: "本月有效保费", value: "¥1.27", unit: "亿", delta: "+18.6%", trend: "up", desc: "AI 延保产品贡献" },
  { key: "coverage", label: "类目覆盖率", value: "82", unit: "%", delta: "+9pt", trend: "up", desc: "已覆盖 / 适合做延保类目" },
  { key: "penetration", label: "GMV 渗透率", value: "0.041", unit: "%", delta: "+0.019pt", trend: "up", desc: "延保 GMV / 主品 GMV" },
  { key: "speed", label: "平均建品耗时", value: "14", unit: "分钟", delta: "-99%", trend: "down", desc: "从 3-5 天压缩" },
];

// 商机雷达 — 类目机会排行（增量缺口 / 异常困境 / 节令热点）
export const OPPORTUNITIES = [
  {
    id: "OPP-2062353401",
    title: "跑步机 · 核心部件延保缺口",
    category: ["运动户外", "健身训练", "跑步机"],
    type: "增量缺口",
    score: 92,
    gmv: "4.67 亿/月",
    penetration: "2.1%",
    trigger: "该类目主品月 GMV 4.67 亿，但延保订单渗透仅 2.1%，远低于 3C 大盘 8% 水平；售后工单显示电机/控制板故障占比超 30%，存在明显保障缺口。",
    insightRefs: ["售后履约数据", "用户评价数据", "竞品行业数据"],
    hot: true,
    status: "待洞察",
  },
  {
    id: "OPP-2062353402",
    title: "扫地机/清洁电器 · 带电高故障",
    category: ["家用电器", "生活电器", "扫地机器人"],
    type: "增量缺口",
    score: 88,
    gmv: "3.12 亿/月",
    penetration: "1.8%",
    trigger: "扫地机故障率高于品类均值，延保渗透仅 1.8%；前筛与售后触点未铺设，核心部件保障空白。",
    insightRefs: ["售后履约数据", "商品基础信息"],
    hot: false,
    status: "待洞察",
  },
  {
    id: "OPP-2062353403",
    title: "父亲节 · 大家电送礼场景",
    category: ["家用电器", "大家电", "冰箱/电视"],
    type: "节令热点",
    score: 85,
    gmv: "2.40 亿/周",
    penetration: "3.4%",
    trigger: "父亲节距开始仅 2 天，送长辈大家电是核心场景，送礼者对“售后省心”“故障免责”敏感度极高，可覆盖意外及原厂质保外衍生损失。",
    insightRefs: ["热点数据", "用户画像", "用户评价数据"],
    hot: true,
    status: "已洞察",
  },
  {
    id: "OPP-2062353404",
    title: "手环/手表 · 电池性能衰减",
    category: ["运动户外", "智能穿戴", "智能手环"],
    type: "增量缺口",
    score: 79,
    gmv: "1.86 亿/月",
    penetration: "4.2%",
    trigger: "可穿戴设备电池衰减是高频差评点，现有延保未覆盖性能衰减场景，存在差异化产品机会。",
    insightRefs: ["用户评价数据", "商品基础信息"],
    hot: false,
    status: "待洞察",
  },
  {
    id: "OPP-2062353405",
    title: "投影仪 · 灯泡/光机赔付异常",
    category: ["家用电器", "影音电器", "投影仪"],
    type: "异常困境",
    score: 74,
    gmv: "0.92 亿/月",
    penetration: "6.7%",
    trigger: "近 4 周该类目延保赔付率从 58% 飙升至 86%，光机故障集中爆发，疑似某批次质量问题，需重定价或调责任。",
    insightRefs: ["延保大盘数据", "售后履约数据"],
    hot: false,
    status: "待诊断",
  },
];

// 商机洞察 — 跑步机详情（四卡片）
export const INSIGHT_DETAIL = {
  category: ["运动户外", "健身训练", "跑步机"],
  summary: "基于多源商品数据（商品基础属性、评价、售后、用户画像、履约数据），按“商品类目”维度完成保险商机洞察分析，为您的保险产品设计提供决策支撑。",
  cards: {
    coreFindings: {
      title: "核心发现",
      icon: "check",
      items: [
        { text: "家用跑步机市场呈现两极分化，高端智能化（如支持华为 HiLink）与轻量化折叠款成为主流需求。", ref: "用户评价数据 · 12,847 条" },
        { text: "核心硬件（马达、变频器）的维修成本与厂家质保定义的模糊性是用户售后维权的主要痛点。", ref: "售后履约数据 · 近 90 天" },
        { text: "智能化生态（APP 课程、数据同步）正成为产品核心竞争力，软件稳定性风险随之上升。", ref: "竞品行业数据" },
        { text: "折叠机构的耐用性与大屏显示器的损坏风险是导致维修成本高昂的关键因素。", ref: "商品基础信息" },
      ],
    },
    coreRisks: {
      title: "核心风险点",
      icon: "alert",
      items: [
        { text: "马达及驱动故障：作为核心动力源，马达过热或变频器烧毁的维修费用极高，占整机均价 30% 以上，且厂家易以过载为由拒保。", ref: "售后履约数据" },
        { text: "电子控制系统失效：显示屏黑屏、触控失灵及主板故障发生率随使用年限显著增加，尤其潮湿环境下电路板腐蚀风险突出。", ref: "用户评价数据" },
        { text: "跑带磨损与偏移：长期高频使用导致跑带打滑、偏带或异常磨损，影响寿命甚至引发跌倒等安全事故。", ref: "售后履约数据" },
        { text: "智能软件兼容性：系统升级可能出现 APP 连接失败、固件更新死机等 S 类故障，影响智能化体验持续性。", ref: "竞品行业数据" },
      ],
    },
    focusAreas: {
      title: "保险重点关注领域",
      icon: "eye",
      items: [
        { text: "核心部件延长保修：重点覆盖马达、变频器及控制主板等高价易损件，弥补原厂对易损件保修期限较短的缺陷。", ref: "本体维度 · 商品本身" },
        { text: "显示屏意外损失保障：针对高端大彩屏型号设计意外碎屏保障，解决用户因磕碰或搬运导致的昂贵屏幕更换费用。", ref: "本体维度 · 使用场景" },
        { text: "居家健身意外伤害：保障用户在使用跑步机过程中因机器故障或操作不当引发的扭伤、跌倒等医疗费用及住院津贴。", ref: "本体维度 · 用户需求" },
      ],
    },
    actions: {
      title: "关键行动建议",
      icon: "lightbulb",
      items: [
        { text: "针对华为生态等智能机型，开发内置式的首年意外 + 三年延保组合方案，提升高端用户购买意愿。", ref: "用户画像 · 高客单人群" },
        { text: "建立基于跑带掉粉、异响等用户差评触发的预警式上门保养服务保障计划，降低大额赔付率。", ref: "售后履约数据" },
        { text: "保定保价根据折叠率和电机功率进行差异化系数设定，针对超薄足跑步机与专业跑步机实行分类定价。", ref: "商品基础信息 · 价格段" },
        { text: "营销侧重点突出原厂保修后的维修费用对比，利用维修成本痛点转化为延保产品购买动能。", ref: "竞品行业数据" },
      ],
    },
  },
  // 利益点与风险矩阵
  profitPoints: [
    { title: "核心部件高维修成本", keyword: "马达/控制板", importance: 95, confidence: 0.92 },
    { title: "智能生态绑定", keyword: "HiLink/APP", importance: 82, confidence: 0.85 },
    { title: "高端碎屏焦虑", keyword: "大彩屏", importance: 78, confidence: 0.88 },
    { title: "居家安全顾虑", keyword: "意外伤害", importance: 70, confidence: 0.76 },
  ],
  riskMatrix: [
    { risk: "马达/驱动故障", probability: "高", impact: "高", level: "critical" },
    { risk: "电子控制失效", probability: "中", impact: "高", level: "high" },
    { risk: "跑带磨损偏移", probability: "高", impact: "中", level: "high" },
    { risk: "软件兼容性", probability: "中", impact: "低", level: "medium" },
  ],
};

// 产品设计任务列表
export const DESIGN_TASKS = [
  {
    id: "2062353437",
    triggerType: "AI自动触发",
    title: "大促返场 · 9.9 元意外险加购插件",
    trigger: "大促返场信号处于 Day 0，用户进入“最后捡漏”决策期，价格敏感度极高。通过 9.9 元极低单价意外险作为加购插件，可快速利用返场余热流量实现规模化转化，固化数码板块在大促后期的渗透率。",
    owner: "系统大模型",
    time: "2026-06-19 03:17",
    categoryCount: 12,
    productCount: 3,
    strategySource: "活动",
    status: "已完成",
  },
  {
    id: "2062353436",
    triggerType: "AI自动触发",
    title: "父亲节 · 大家电全保礼遇",
    trigger: "父亲节活动距开始仅 2 天，送长辈大家电（如冰箱、电视）是核心场景。送礼者对“售后省心”和“故障免责”敏感度极高，全保产品可覆盖人为意外及原厂质保外的衍生损失（如冰箱食材变质、电视碎屏）。",
    owner: "系统大模型",
    time: "2026-06-19 03:17",
    categoryCount: 8,
    productCount: 2,
    strategySource: "活动",
    status: "已完成",
  },
  {
    id: "2062353628",
    triggerType: "AI自动触发",
    title: "人形机器人 · 首代机全方位护航",
    trigger: "热点信号显示宇树、松延动力等机型已降至 1 万元以下，叠加 618 期间京东平台 625 亿元补贴，人形机器人正从 B 端实验室走向 C 端极客群体。鉴于该品类目前效率仅为人工 30% 且技术仍有争议，用户对“首代机”的耐用性存在极高焦虑，急需低门槛的全保方案护航。",
    owner: "系统大模型",
    time: "2026-06-19 03:17",
    categoryCount: 3,
    productCount: 4,
    strategySource: "热点",
    status: "已完成",
  },
  {
    id: "2062353401",
    triggerType: "人工创建",
    title: "跑步机 · 核心部件延保产品设计",
    trigger: "由解决方案岗 晨雨 基于商机洞察 OPP-2062353401 手动发起，覆盖运动户外下跑步机相关 3 个三级类目。",
    owner: "晨雨",
    time: "2026-06-19 09:42",
    categoryCount: 3,
    productCount: 3,
    strategySource: "商机",
    status: "执行中",
  },
  {
    id: "2062353405",
    triggerType: "定时任务",
    title: "投影仪 · 赔付异常重定价方案",
    trigger: "每周一 08:00 自动巡检触发：投影仪类目延保赔付率连续 4 周走高（58%→86%），系统判定需重定价或调整责任，已自动生成优化方案待核保确认。",
    owner: "经营优化 Agent",
    time: "2026-06-16 08:00",
    categoryCount: 1,
    productCount: 2,
    strategySource: "经营诊断",
    status: "待确认",
  },
];

// 候选产品方案（对应跑步机任务）
export const SHELF = {
  taskId: "2062353401",
  category: ["运动户外", "健身训练", "跑步机"],
  total: 3,
  passed: 2,
  products: [
    {
      id: "2062353439",
      name: "跑步机核心部件 2 年延保",
      spu: "马达/控制板 2 年延长保修",
      price: 79.5,
      tab: "可询价",
      serviceContent: "在服务期限内，因跑步机马达、变频器、主控板等核心动力与控制部件发生非人为质量故障导致无法正常使用的，提供免费维修服务（含工时与配件）。不含跑带、扶手等易损耗材。",
      fulfillment: "维修",
      serviceLimit: "1. 主商品实付金额",
      payment: "服务商垫付",
      serviceType: "延长保修（核心部件）",
      valueCategory: "性能保障 / 部件保",
      underwriteCategory: "延长保修",
      period: "2 年",
      priceRange: "2000-8000 元",
      underwriting: "通过",
      rarity: "legendary",
      power: 92,
      stats: [{ k: "市场潜力", v: 92 }, { k: "风险可控", v: 85 }, { k: "利润空间", v: 78 }],
      underwritingReason: "核心部件故障率与维修成本数据充分，责任边界清晰，定价费率落在合理区间（费率比 1.8%，低于品类警戒线 2.5%），无系统性风险。",
    },
    {
      id: "2062353440",
      name: "跑步机大屏意外碎屏保",
      spu: "高端机型彩屏意外保障",
      price: 39.0,
      tab: "可询价",
      serviceContent: "保障期内，因磕碰、挤压、搬运等意外导致的显示屏碎裂或触控失灵，提供一次屏幕维修或更换服务。",
      fulfillment: "维修/换屏",
      serviceLimit: "1. 屏幕配件成本",
      payment: "服务商垫付",
      serviceType: "意外保障",
      valueCategory: "意外保障 / 屏幕保",
      underwriteCategory: "意外维修",
      period: "1 年",
      priceRange: "3000-8000 元",
      underwriting: "通过",
      rarity: "epic",
      power: 81,
      stats: [{ k: "市场潜力", v: 76 }, { k: "风险可控", v: 88 }, { k: "利润空间", v: 72 }],
      underwritingReason: "意外碎屏场景明确，仅限高端大屏机型投保可控逆选择，赔付上限封顶，风险敞口可控。",
    },
    {
      id: "2062353441",
      name: "居家健身意外伤害津贴",
      spu: "运动意外医疗+住院津贴",
      price: 0,
      tab: "询价不通过",
      serviceContent: "保障用户在使用本跑步机过程中因机器故障或操作不当引发的扭伤、跌倒等，提供意外医疗费用报销及住院津贴。",
      fulfillment: "现金赔付",
      serviceLimit: "保额 5000 元",
      payment: "保司直赔",
      serviceType: "意外伤害",
      valueCategory: "人身意外 / 医疗津贴",
      underwriteCategory: "意外伤害险",
      period: "1 年",
      priceRange: "全价位段",
      underwriting: "不通过",
      rarity: "locked",
      power: 0,
      stats: [{ k: "市场潜力", v: 70 }, { k: "风险可控", v: 28 }, { k: "利润空间", v: 40 }],
      underwritingReason: "人身意外伤害涉及医疗险经营资质与精算定价数据缺失，因果链无法溯源到可靠出险率，存在系统性风险。建议：拆分为纯财产损失责任，或引入持牌健康险主体共保后再上架。",
    },
  ],
};

export const OPTIMIZATION_SHELF = {
  taskId: "OPT-20260701-009",
  sourceProductId: "ALPHA-PD-20260618-009",
  sourceProductName: "投影仪 1 年光机保",
  category: ["家用电器", "影音娱乐", "投影仪"],
  total: 3,
  passed: 2,
  products: [
    {
      id: "3062353501",
      name: "投影仪光机保 · 批次限责改版",
      spu: "2000-4000 元中端投影仪光机延保",
      price: 69,
      tab: "可询价",
      serviceContent: "针对 2000-4000 元中端投影仪，保留原光机故障维修责任，但将异常批次纳入观察名单；对已命中批次仅承保原厂质保外自然故障，不覆盖已披露质量问题导致的集中出险。",
      fulfillment: "寄修/上门取件",
      serviceLimit: "1 次 / 年，最高不超过主商品实付金额 60%",
      payment: "服务商垫付",
      serviceType: "延长保修（光机组件）",
      valueCategory: "性能保障 / 光机保",
      underwriteCategory: "延长保修",
      period: "1 年",
      priceRange: "2000-4000 元",
      underwriting: "通过",
      rarity: "legendary",
      power: 88,
      stats: [{ k: "赔付改善", v: 86 }, { k: "转化保持", v: 74 }, { k: "风险可控", v: 90 }],
      sourceProductId: "ALPHA-PD-20260618-009",
      sourceProductName: "投影仪 1 年光机保",
      sourceType: "老品优化",
      underwritingReason: "已对异常批次做责任收窄，服务上限与赔付边界更清晰，预计可降低集中出险敞口，同时保留中端机核心卖点。",
    },
    {
      id: "3062353502",
      name: "投影仪光机保 · 费率重定价版",
      spu: "中端投影仪光机 1 年延保重定价",
      price: 89,
      tab: "可询价",
      serviceContent: "保持光机自然故障维修责任不变，将 2000-4000 元价位段费率上调至 9.2%，并对 618 后出险高发 SPU 设置 30 天观察期。",
      fulfillment: "寄修/换件",
      serviceLimit: "1 次 / 年，含光机核心配件与工时",
      payment: "服务商垫付",
      serviceType: "延长保修（重定价）",
      valueCategory: "性能保障 / 光机保",
      underwriteCategory: "延长保修",
      period: "1 年",
      priceRange: "2000-4000 元",
      underwriting: "通过",
      rarity: "epic",
      power: 82,
      stats: [{ k: "赔付改善", v: 80 }, { k: "转化保持", v: 68 }, { k: "风险可控", v: 84 }],
      sourceProductId: "ALPHA-PD-20260618-009",
      sourceProductName: "投影仪 1 年光机保",
      sourceType: "老品优化",
      underwritingReason: "费率覆盖近 4 周赔付抬升，观察期能缓释促销后集中报修风险；需人工确认是否影响商详页转化。",
    },
    {
      id: "3062353503",
      name: "投影仪全机安心保扩责版",
      spu: "光机 + 主板 + 人为意外组合保障",
      price: 129,
      tab: "询价不通过",
      serviceContent: "在原光机保基础上扩展主板与人为意外责任，试图以组合保障提升客单价。",
      fulfillment: "寄修/换件",
      serviceLimit: "2 次 / 年",
      payment: "服务商垫付",
      serviceType: "综合保障",
      valueCategory: "性能保障 / 组合保",
      underwriteCategory: "综合维修",
      period: "1 年",
      priceRange: "2000-6000 元",
      underwriting: "不通过",
      rarity: "locked",
      power: 0,
      stats: [{ k: "赔付改善", v: 42 }, { k: "转化保持", v: 64 }, { k: "风险可控", v: 35 }],
      sourceProductId: "ALPHA-PD-20260618-009",
      sourceProductName: "投影仪 1 年光机保",
      sourceType: "老品优化",
      underwritingReason: "在赔付异常未收敛前扩责会放大系统性风险，且人为意外责任缺少足够定价样本，暂不建议进入候选货架。",
    },
  ],
};

// 经营诊断 — 下钻树
export const DIAGNOSTIC = {
  northStar: [
    { label: "综合赔付率", value: "63.2%", baseline: "60%", status: "warn" },
    { label: "承保利润率", value: "21.4%", baseline: "20%", status: "good" },
    { label: "保费规模", value: "1.27 亿", baseline: "1.05 亿", status: "good" },
  ],
  anomaly: {
    metric: "投影仪类目综合赔付率",
    current: 0.86,
    baseline: 0.58,
    drilldown: [
      { dim: "销售渠道", target: "京东自营商详页", contribution: "62%", note: "该渠道赔付集中" },
      { dim: "延保产品", target: "投影仪 1 年光机保", contribution: "78%", note: "光机故障集中爆发" },
      { dim: "价格段", target: "2000-4000 元中端机", contribution: "55%", note: "某批次质量问题" },
      { dim: "时间", target: "近 4 周", contribution: "—", note: "618 后集中出险" },
    ],
    rootCause: "投影仪类目近 4 周赔付率从 58% 飙升至 86%，归因定位为：2000-4000 元中端机型某批次光机故障集中爆发，叠加 618 后用户集中报修。该批次延保责任未及时随主品质量风险更新。",
    actions: [
      "对受影响 SPU 立即重定价，费率上调至 9.2%",
      "对该批次缩窄光机责任至原厂保修期外",
      "向核保推送系统性风险提示，触发批次级复核",
    ],
  },
};

// 我的产品（含历史老品贡献回看 + 去重）
export const ASSETS = [
  { id: "ALPHA-PD-20260630-001", name: "跑步机核心部件 2 年延保", category: "运动户外", launch: "2026-06", status: "草稿/待提交", gmvContribution: "—", premium: "—", penetration: "—", isLegacy: false, note: "从跑步机核心部件商机生成，待提交审核" },
  { id: "ALPHA-PD-20260630-002", name: "跑步机大屏意外碎屏保", category: "运动户外", launch: "2026-06", status: "审核中", gmvContribution: "—", premium: "—", penetration: "—", isLegacy: false, note: "提交审核后版本锁定，只能另存新草稿" },
  { id: "ALPHA-PD-20260618-009", name: "投影仪 1 年光机保改版", category: "家用电器", launch: "2026-06", status: "已驳回", gmvContribution: "—", premium: "—", penetration: "—", isLegacy: false, note: "驳回意见：批次级质量风险口径待补充" },
  { id: "ALPHA-PD-20240115-006", name: "3C 数码通用意外换新保", category: "3C数码", launch: "2024-01", status: "已上线", gmvContribution: "¥3,420 万", premium: "¥210 万", penetration: "9.2%", isLegacy: true, note: "历史老品，至今仍是 3C 板块贡献 TOP3" },
  { id: "ALPHA-PD-20230922-003", name: "家电延长保修 3 年版", category: "家用电器", launch: "2023-09", status: "已上线", gmvContribution: "¥2,880 万", premium: "¥176 万", penetration: "7.8%", isLegacy: true, note: "老品长尾贡献稳定，可通过问问 Alpha 另存改版草稿" },
];

// 相似产品去重检测（设计时提示）
export const DEDUP = [
  { name: "跑步机整机延长保修 1 年", similarity: 0.82, reason: "责任范围与新方案核心部件保有 82% 重叠，建议合并或差异化", status: "在售" },
];

// 定时任务（日历 + 列表）
export const SCHEDULES = [
  { id: "S-01", name: "全类目商机雷达巡检", cron: "每周一 08:00", desc: "扫描全类目增量缺口与异常困境，推送商机榜", nextRun: "周一 08:00", owner: "商机洞察 Agent", on: true, lastResult: "本周新增 7 条机会，TOP1：跑步机核心部件延保" },
  { id: "S-02", name: "赔付率异常监控", cron: "每日 07:30", desc: "逐 SPU 监控赔付率/出险率/聚集性风险，异常即推送核保", nextRun: "明日 07:30", owner: "产品健康诊断 Agent", on: true, lastResult: "发现 1 处异常：投影仪光机保赔付率 86%" },
  { id: "S-03", name: "新品上线观测周报", cron: "每周五 17:00", desc: "对近 30 天上线新品推送渗透/规模/反馈，附优化建议", nextRun: "周五 17:00", owner: "经营优化 Agent", on: true, lastResult: "3 款新品中 2 款渗透达标，1 款建议调价" },
  { id: "S-04", name: "竞品延保监控", cron: "每周三 10:00", desc: "监控淘天等平台同类目延保价格/责任变化", nextRun: "周三 10:00", owner: "DeepSearch Agent", on: false, lastResult: "已暂停" },
  { id: "S-05", name: "节令热点机会扫描", cron: "每日 09:00", desc: "结合时令节气/电商大促，挖掘退换修补以外的产品机会", nextRun: "明日 09:00", owner: "商机洞察 Agent", on: true, lastResult: "命中父亲节大家电送礼场景" },
];

// 星河 & JoySpace 生态
export const ECOSYSTEM = {
  agents: [
    { name: "跑步机风险洞察助手", desc: "由本次跑步机洞察工作流一键沉淀生成", calls: 1280, status: "生效中", source: "Alpha 工作流" },
    { name: "大家电赔付归因助手", desc: "封装经营诊断下钻 SOP", calls: 642, status: "生效中", source: "Alpha 工作流" },
    { name: "延保责任设计 Critic", desc: "复用产品设计判别器，挂载红线规则库", calls: 2104, status: "生效中", source: "Alpha 工作流" },
  ],
  knowledgeBases: [
    { name: "我的 · 运动户外延保 Wiki", docs: 48, type: "个人", status: "生效中", from: "人工确认沉淀" },
    { name: "团队 · 商品故障标签库", docs: 312, type: "共享", status: "生效中", from: "团队共建" },
    { name: "团队 · 延保定价口径字典", docs: 86, type: "共享", status: "生效中", from: "团队共建" },
    { name: "团队 · 竞品延保条款库", docs: 154, type: "共享", status: "生效中", from: "DeepSearch 回流" },
  ],
  joyspaceDocs: [
    { name: "智能化 C 延保产品数据指标", owner: "吕涵", time: "今天 16:05", type: "doc" },
    { name: "Alpha 延保产品数据指标", owner: "吕涵", time: "今天 15:31", type: "doc" },
    { name: "竞品分析——蚁小保 VS 京小贝", owner: "谭雨菡", time: "今天 15:17", type: "doc" },
    { name: "Alpha用户需求统计", owner: "吕涵", time: "昨天 15:18", type: "sheet" },
  ],
};

// 全局对话脚本（演示用，模拟 AI 流程）
export type ChatScript = {
  intent: string;
  userMsg: string;
  steps: string[]; // AI 执行步骤
  reply: string; // 最终回答
  navigate?: string; // 完成后可跳转
  navLabel?: string;
};

export const CHAT_SCRIPTS: ChatScript[] = [
  {
    intent: "opportunity",
    userMsg: "帮我看看跑步机类目有没有延保机会，重点看电机故障",
    steps: [
      "解析意图：商机洞察 · 运动户外/健身训练/跑步机",
      "分析商品属性与故障特征",
      "分析目标用户画像与购买倾向",
      "分析流量与转化缺口",
      "整理优先机会、关键风险与建议下一步",
    ],
    reply: "跑步机类目主品月 GMV 4.67 亿，但延保渗透仅 2.1%，是明显的增量缺口。核心痛点是马达/控制板故障，占整机均价 30% 以上且厂家常以过载拒保。建议优先做「核心部件延保」。是否基于当前商机洞察输出产品方案？",
  },
  {
    intent: "design",
    userMsg: "基于这个洞察，帮我设计 3 套延保产品方案",
    steps: [
      "分析商品属性与故障特征",
      "分析目标用户画像与购买倾向",
      "分析流量与转化缺口",
      "扫描历史同类资产去重并标注差异化",
      "生成候选方案并做核保/定价初筛",
    ],
    reply: "已产出 3 套候选方案并完成核保初筛，其中 2 套通过。候选货架只展示通过方案；未通过方向放在右侧思路的把关说明里。满意后可创建产品草稿。",
  },
  {
    intent: "diagnostic",
    userMsg: "投影仪赔付率为什么涨这么多？",
    steps: [
      "定位负向指标与异常时间段",
      "按渠道、产品、价格段、时间做多级下钻",
      "关联售后履约数据与批次信息",
    ],
    reply: "投影仪类目近 4 周赔付率从 58% 飙到 86%。下钻定位到：2000-4000 元中端机某批次光机故障集中爆发，叠加 618 后集中报修，且延保责任未随主品质量风险更新。已生成重定价方案待核保确认。",
  },
  {
    intent: "agent",
    userMsg: "把这次分析里可复用的策略和 Wiki 词条列出来，先不要写入团队资产",
    steps: [
      "识别本次分析中可复用的策略与 Wiki 词条",
      "区分策略模板、Alpha Wiki 与知识源",
      "生成待确认沉淀清单",
    ],
    reply: "已识别到 2 条待确认沉淀：1 条策略模板、1 条 Alpha Wiki 词条。确认后才会进入团队资产；未确认只保留在本对话。",
    navigate: "/team-assets",
    navLabel: "查看团队资产",
  },
];

// ============ 商家险场景数据（与延保共用底座，差异化展示） ============
export const MERCHANT_KPIS = [
  { key: "premium", label: "本月有效保费", value: "¥3,860", unit: "万", delta: "+24.2%", trend: "up", desc: "商家险增值服务贡献" },
  { key: "merchants", label: "签约商家数", value: "1,842", unit: "家", delta: "+312", trend: "up", desc: "POP / 自营商家" },
  { key: "ratio", label: "晚到赔出险率", value: "1.9", unit: "%", delta: "-0.6pt", trend: "down", desc: "风控后显著下降" },
  { key: "speed", label: "平均签约转化", value: "8", unit: "分钟", delta: "-95%", trend: "down", desc: "从 3 天压缩" },
];

export const MERCHANT_OPPORTUNITIES = [
  {
    id: "MOPP-7781",
    title: "服饰商家 · 退货运费险升级",
    category: ["POP商家", "服饰内衣", "女装"],
    type: "增量缺口",
    score: 90,
    gmv: "退货率 28%",
    penetration: "运费险覆盖 41%",
    trigger: "女装类目退货率高达 28%，但商家运费险覆盖仅 41%。为高退货商家提供阶梯式运费险 + 退货拦截组合，可同时降低商家成本与平台纠纷率。",
    insightRefs: ["商家履约数据", "订单退货数据"],
    hot: true,
    status: "待洞察",
  },
  {
    id: "MOPP-7782",
    title: "生鲜商家 · 坏单保障",
    category: ["自营商家", "生鲜", "水果"],
    type: "节令热点",
    score: 86,
    gmv: "客诉率 6.2%",
    penetration: "坏单险覆盖 12%",
    trigger: "夏季高温临近，生鲜坏单客诉率升至 6.2%，坏单险覆盖不足。结合产地直发场景设计坏单先赔，可显著提升商家复购与用户体验。",
    insightRefs: ["商家履约数据", "舆情数据"],
    hot: true,
    status: "待洞察",
  },
  {
    id: "MOPP-7783",
    title: "3C商家 · 正品保障保证金险",
    category: ["POP商家", "手机数码", "手机"],
    type: "增量缺口",
    score: 81,
    gmv: "保证金占用高",
    penetration: "未覆盖",
    trigger: "中小 3C 商家正品保障保证金占用资金量大，可用保证金责任险替代部分现金保证金，释放商家现金流，提升入驻意愿。",
    insightRefs: ["商家信用数据", "竞品行业数据"],
    hot: false,
    status: "待洞察",
  },
  {
    id: "MOPP-7784",
    title: "家居商家 · 安装责任险",
    category: ["POP商家", "家居建材", "定制家具"],
    type: "异常困境",
    score: 76,
    gmv: "安装纠纷上升",
    penetration: "覆盖 8%",
    trigger: "定制家具安装环节纠纷近 3 月上升，安装责任界定模糊导致赔付争议。需设计安装责任险明确权责，降低平台介入成本。",
    insightRefs: ["商家履约数据", "客诉数据"],
    hot: false,
    status: "待诊断",
  },
];

export const MERCHANT_NAV_HINT = "商家险与延保共用同一数据/知识/Agent/评估底座，仅在触点(商家侧)、履约链路与投保对象上不同。";

// ============ Codex 式：会话 / 项目 / 今日推荐问题 ============

// 今日推荐问题（基于商机雷达智能生成，引导用户提出最该问的问题）
export const TODAY_PROMPTS = [
  { icon: "radar", text: "今天我负责的类目里，最该做的延保机会是哪个？", tag: "商机洞察" },
  { icon: "alert", text: "投影仪延保赔付率为什么涨这么多？帮我归因", tag: "经营诊断" },
  { icon: "design", text: "给跑步机核心部件设计 3 套延保方案并核保", tag: "产品设计" },
  { icon: "history", text: "我的历史老品里，哪些还有增长空间？", tag: "资产复盘" },
];

// 左侧：最近会话
export const RECENT_CHATS = [
  { id: "c1", title: "跑步机核心部件延保机会", time: "10 分钟前", pinned: true },
  { id: "c2", title: "投影仪赔付率异常归因", time: "1 小时前", pinned: false },
  { id: "c3", title: "父亲节大家电送礼场景方案", time: "今天 09:12", pinned: false },
  { id: "c4", title: "扫地机带电高故障洞察", time: "昨天", pinned: false },
  { id: "c5", title: "手环电池衰减延保可行性", time: "昨天", pinned: false },
  { id: "c6", title: "618 后延保大盘复盘", time: "2 天前", pinned: false },
];

// 左侧：我的项目
export const MY_PROJECTS = [
  {
    id: "p1",
    name: "运动户外延保攻坚",
    count: 3,
    color: "#e1251b",
    chats: ["跑步机核心部件延保机会", "给跑步机设计 3 套方案并核保", "手环屏幕保可行性"],
  },
  {
    id: "p2",
    name: "家电延保覆盖率提升",
    count: 2,
    color: "#2e5bff",
    chats: ["投影仪赔付率异常归因", "扫地机带电高故障洞察"],
  },
  {
    id: "p3",
    name: "Q3 汇报材料整理",
    count: 1,
    color: "#f59e0b",
    chats: ["延保机会与产品草稿汇总"],
  },
];

// 左侧：团队项目
export const TEAM_PROJECTS = [
  { id: "tp1", name: "商家险·运费险升级", owner: "团队", count: 12 },
  { id: "tp2", name: "延保定价模型迭代", owner: "核保组", count: 6 },
];

// ============ 多岗位角色 ============
export type RoleKey = "solution" | "sales" | "underwrite" | "quant";

export const ROLES: { key: RoleKey; name: string; short: string; desc: string; focus: string }[] = [
  { key: "solution", name: "解决方案岗", short: "方案", desc: "发现商机、设计方案、对规模与利润负责", focus: "商机洞察与产品设计" },
  { key: "sales", name: "销售/运营岗", short: "销售", desc: "盯订阅类目下延保产品的销售盘面", focus: "销售与渗透经营" },
  { key: "underwrite", name: "核保/精算岗", short: "核保", desc: "风险评估、赔付归因、定价合规", focus: "风险与赔付" },
  { key: "quant", name: "量化策略岗", short: "量化", desc: "用实验与模型识别机会、提升指标", focus: "实验与策略" },
];

// 每个角色关注的指标看板（同一份订阅类目，不同角色看不同数据）
export const ROLE_METRICS: Record<RoleKey, { title: string; cards: { label: string; value: string; unit: string; delta: string; trend: "up" | "down"; note: string }[]; hint: string }> = {
  solution: {
    title: "我的商机与设计盘面",
    hint: "聚焦：订阅类目里哪个机会最该做、方案进展如何",
    cards: [
      { label: "订阅类目覆盖率", value: "82", unit: "%", delta: "+9pt", trend: "up", note: "已覆盖/适合做延保" },
      { label: "待处理商机", value: "7", unit: "条", delta: "+3", trend: "up", note: "本周新增" },
      { label: "在设计方案", value: "5", unit: "套", delta: "+2", trend: "up", note: "含 2 套待核保" },
      { label: "平均建品耗时", value: "14", unit: "分钟", delta: "-99%", trend: "down", note: "从 3-5 天压缩" },
    ],
  },
  sales: {
    title: "我的销售盘面（订阅类目）",
    hint: "聚焦：订阅类目下延保产品卖得怎么样、渗透与转化",
    cards: [
      { label: "延保 GMV（本月）", value: "¥4,280", unit: "万", delta: "+22.4%", trend: "up", note: "订阅类目合计" },
      { label: "订单渗透率", value: "4.1", unit: "%", delta: "+0.6pt", trend: "up", note: "延保/主品" },
      { label: "穿透转化率", value: "11.3", unit: "%", delta: "+1.8pt", trend: "up", note: "曝光→购买" },
      { label: "TOP 单品贡献", value: "¥3,420", unit: "万", delta: "+8.1%", trend: "up", note: "3C 意外换新保" },
    ],
  },
  underwrite: {
    title: "我的风险盘面",
    hint: "聚焦：赔付是否异常、哪些 SPU 需要复核与重定价",
    cards: [
      { label: "综合赔付率", value: "63.2", unit: "%", delta: "+3.2pt", trend: "up", note: "警戒线 60%" },
      { label: "异常 SPU", value: "3", unit: "个", delta: "+1", trend: "up", note: "需复核" },
      { label: "承保利润率", value: "21.4", unit: "%", delta: "+1.4pt", trend: "up", note: "可控" },
      { label: "聚集性风险预警", value: "1", unit: "处", delta: "新增", trend: "up", note: "投影仪光机保" },
    ],
  },
  quant: {
    title: "我的实验盘面",
    hint: "聚焦：在跑的策略实验、哪个胜出、可放量",
    cards: [
      { label: "在跑实验", value: "6", unit: "个", delta: "+2", trend: "up", note: "A/A 校验通过" },
      { label: "显著胜出", value: "2", unit: "个", delta: "+1", trend: "up", note: "可放量" },
      { label: "策略增量 GMV", value: "¥640", unit: "万", delta: "+15%", trend: "up", note: "实验组净增" },
      { label: "取数提效", value: "78", unit: "%", delta: "-", trend: "down", note: "自动多维下钻" },
    ],
  },
};

// 角色对应的推荐问题（切角色即换内容）
export const ROLE_PROMPTS: Record<RoleKey, { icon: string; text: string; tag: string }[]> = {
  solution: [
    { icon: "radar", text: "我订阅的类目里，最该做的延保机会是哪个？", tag: "商机洞察" },
    { icon: "design", text: "给跑步机核心部件设计 3 套延保方案并核保", tag: "产品设计" },
    { icon: "history", text: "我的历史老品里，哪些还有增长空间？", tag: "资产复盘" },
    { icon: "alert", text: "投影仪延保赔付率为什么涨这么多？", tag: "经营诊断" },
  ],
  sales: [
    { icon: "radar", text: "我订阅类目下延保产品本周卖得怎么样？", tag: "销售分析" },
    { icon: "alert", text: "哪个类目渗透率掉了，帮我定位原因", tag: "渗透诊断" },
    { icon: "design", text: "给我一份订阅类目的销售复盘周报", tag: "经营复盘" },
    { icon: "history", text: "哪些推荐位转化最高，值得加投？", tag: "渠道优化" },
  ],
  underwrite: [
    { icon: "alert", text: "近 4 周哪些 SPU 赔付率异常？帮我归因", tag: "赔付归因" },
    { icon: "radar", text: "跑步机核心部件延保的冷启动费率给个建议", tag: "冷启动定价" },
    { icon: "design", text: "扫描订阅类目的聚集性风险与薅羊毛迹象", tag: "风险监控" },
    { icon: "history", text: "投影仪光机保是否需要重定价？给依据", tag: "重定价" },
  ],
  quant: [
    { icon: "radar", text: "帮我设计一个延保加购位的 AB 实验", tag: "实验设计" },
    { icon: "alert", text: "当前在跑的策略哪个显著胜出？", tag: "策略对比" },
    { icon: "design", text: "按价格段/渠道多维下钻订阅类目渗透", tag: "多维下钻" },
    { icon: "history", text: "上月放量的策略效果回收如何？", tag: "效果回收" },
  ],
};

// ============ 类目订阅（三级类目多选） ============
export const CATEGORY_TREE = [
  {
    l1: "运动户外",
    l2: [
      { name: "健身训练", l3: ["跑步机", "动感单车", "椭圆机", "划船机"] },
      { name: "智能穿戴", l3: ["智能手环", "运动手表"] },
    ],
  },
  {
    l1: "家用电器",
    l2: [
      { name: "生活电器", l3: ["扫地机器人", "洗地机", "空气净化器"] },
      { name: "大家电", l3: ["冰箱", "电视", "洗衣机"] },
      { name: "影音电器", l3: ["投影仪", "音响"] },
    ],
  },
  {
    l1: "手机数码",
    l2: [
      { name: "手机通讯", l3: ["手机", "平板"] },
      { name: "电脑办公", l3: ["笔记本", "显示器"] },
    ],
  },
];

// 用户默认订阅的三级类目
export const DEFAULT_SUBSCRIPTIONS = ["跑步机", "智能手环", "扫地机器人", "投影仪"];

// ============ 项目工作区（Claude 式右栏） ============
export const PROJECT_WORKSPACE = {
  name: "运动户外延保攻坚",
  goal: "把跑步机核心部件延保做成订阅类目里的标杆产品，30 天内渗透率从 2.1% 提升到 5%。",
  // 规划步骤（Progress）
  steps: [
    { title: "商机洞察", status: "done", desc: "跑步机核心部件缺口已确认" },
    { title: "产品设计", status: "done", desc: "3 套方案 / 2 套通过核保" },
    { title: "定价核保", status: "doing", desc: "核心部件延保冷启动定价复核中" },
    { title: "提交审核", status: "todo", desc: "草稿确认后提交后置流程" },
    { title: "上线观测", status: "todo", desc: "上线后 7 天渗透/转化回收" },
  ],
  // 项目全部文件
  files: [
    { name: "跑步机商机洞察报告.md", type: "doc", time: "今天 10:12", from: "Alpha 生成" },
    { name: "产品方案_核心部件延保.json", type: "schema", time: "今天 10:31", from: "Alpha 生成" },
    { name: "核保初筛意见.md", type: "doc", time: "今天 10:42", from: "核保 Agent" },
    { name: "竞品延保对标_淘天.md", type: "doc", time: "昨天", from: "DeepSearch 回流" },
    { name: "经营观测看板配置.json", type: "schema", time: "昨天", from: "Alpha 生成" },
  ],
  // 上下文/附件
  context: [
    { name: "智能化C延保产品数据指标.pdf", type: "pdf" },
    { name: "Alpha用户需求统计.xlsx", type: "sheet" },
  ],
  // 引用过的团队资产
  knowledgeBases: [
    { name: "运动户外延保 Wiki", type: "Alpha Wiki", docs: 48, status: "已引用" },
    { name: "商品故障标签库", type: "共享", docs: 312, status: "已引用" },
    { name: "延保定价口径字典", type: "共享", docs: 86, status: "已引用" },
    { name: "竞品延保条款库", type: "共享", docs: 154, status: "可申请" },
  ],
};

// ============ 全量数据指标页（按角色） ============
// 12 周趋势（用于折线/柱状）
export const TREND_WEEKS = ["W19", "W20", "W21", "W22", "W23", "W24", "W25", "W26", "W27", "W28", "W29", "W30"];

export const ROLE_DATAPAGE: Record<RoleKey, {
  title: string;
  subtitle: string;
  trend: { name: string; unit: string; series: number[] };
  breakdown: { dim: string; rows: { name: string; v1: string; v2: string; v3: string; flag?: "up" | "down" | "warn" }[]; cols: string[] };
  extraKpis: { label: string; value: string; unit: string; delta: string; trend: "up" | "down" }[];
}> = {
  solution: {
    title: "商机与设计 · 全量数据",
    subtitle: "订阅类目下的商机转化与产品设计全景",
    trend: { name: "在设计/已上架方案数", unit: "套", series: [2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 11] },
    extraKpis: [
      { label: "机会→洞察转化", value: "68", unit: "%", delta: "+12pt", trend: "up" },
      { label: "洞察→方案转化", value: "54", unit: "%", delta: "+7pt", trend: "up" },
      { label: "方案核保通过率", value: "71", unit: "%", delta: "+5pt", trend: "up" },
      { label: "方案→上架转化", value: "62", unit: "%", delta: "+9pt", trend: "up" },
    ],
    breakdown: {
      dim: "按订阅类目",
      cols: ["类目", "待处理商机", "在设计方案", "已上架"],
      rows: [
        { name: "跑步机", v1: "3", v2: "2", v3: "1", flag: "up" },
        { name: "智能手环", v1: "2", v2: "1", v3: "0" },
        { name: "扫地机器人", v1: "1", v2: "1", v3: "2" },
        { name: "投影仪", v1: "1", v2: "1", v3: "3", flag: "warn" },
      ],
    },
  },
  sales: {
    title: "延保销售 · 全量数据",
    subtitle: "订阅类目下延保产品的销售、渗透与转化全景",
    trend: { name: "延保 GMV", unit: "万元", series: [2680, 2810, 2950, 3120, 3260, 3380, 3510, 3680, 3820, 3990, 4120, 4280] },
    extraKpis: [
      { label: "延保 GMV（本月）", value: "¥4,280", unit: "万", delta: "+22.4%", trend: "up" },
      { label: "订单渗透率", value: "4.1", unit: "%", delta: "+0.6pt", trend: "up" },
      { label: "穿透转化率", value: "11.3", unit: "%", delta: "+1.8pt", trend: "up" },
      { label: "客单价", value: "¥58", unit: "", delta: "+4.2%", trend: "up" },
    ],
    breakdown: {
      dim: "按订阅类目（本月）",
      cols: ["类目", "延保 GMV", "渗透率", "环比"],
      rows: [
        { name: "跑步机", v1: "¥1,180万", v2: "2.1%", v3: "+18%", flag: "up" },
        { name: "智能手环", v1: "¥860万", v2: "4.2%", v3: "+9%" },
        { name: "扫地机器人", v1: "¥1,420万", v2: "1.8%", v3: "+24%", flag: "up" },
        { name: "投影仪", v1: "¥820万", v2: "6.7%", v3: "-6%", flag: "down" },
      ],
    },
  },
  underwrite: {
    title: "风险与赔付 · 全量数据",
    subtitle: "订阅类目下延保产品的赔付率、利润与风险全景",
    trend: { name: "综合赔付率", unit: "%", series: [56, 57, 58, 59, 58, 60, 61, 63, 64, 66, 68, 63] },
    extraKpis: [
      { label: "综合赔付率", value: "63.2", unit: "%", delta: "+3.2pt", trend: "up" },
      { label: "承保利润率", value: "21.4", unit: "%", delta: "+1.4pt", trend: "up" },
      { label: "件均赔付", value: "¥412", unit: "", delta: "+6.8%", trend: "up" },
      { label: "结案时效", value: "2.3", unit: "天", delta: "-0.4", trend: "down" },
    ],
    breakdown: {
      dim: "按 SPU（近 4 周）",
      cols: ["SPU", "赔付率", "状态", "建议"],
      rows: [
        { name: "投影仪光机保", v1: "86%", v2: "异常", v3: "重定价", flag: "warn" },
        { name: "跑步机核心部件", v1: "41%", v2: "健康", v3: "维持", flag: "up" },
        { name: "扫地机带电保", v1: "58%", v2: "临界", v3: "观察" },
        { name: "手环屏幕保", v1: "33%", v2: "健康", v3: "可扩量", flag: "up" },
      ],
    },
  },
  quant: {
    title: "策略与实验 · 全量数据",
    subtitle: "在跑实验、显著性与策略增量全景",
    trend: { name: "策略增量 GMV", unit: "万元", series: [180, 220, 260, 300, 340, 380, 420, 470, 520, 560, 600, 640] },
    extraKpis: [
      { label: "在跑实验", value: "6", unit: "个", delta: "+2", trend: "up" },
      { label: "显著胜出", value: "2", unit: "个", delta: "+1", trend: "up" },
      { label: "策略增量 GMV", value: "¥640", unit: "万", delta: "+15%", trend: "up" },
      { label: "平均提升幅度", value: "8.4", unit: "%", delta: "+1.1pt", trend: "up" },
    ],
    breakdown: {
      dim: "实验明细",
      cols: ["实验", "分组提升", "显著性", "结论"],
      rows: [
        { name: "加购位前置", v1: "+12.3%", v2: "p<0.01", v3: "放量", flag: "up" },
        { name: "价格锚点优化", v1: "+6.8%", v2: "p<0.05", v3: "放量", flag: "up" },
        { name: "组合保推荐", v1: "+2.1%", v2: "不显著", v3: "继续观察" },
        { name: "履约文案 A/B", v1: "+0.4%", v2: "不显著", v3: "停止", flag: "down" },
      ],
    },
  },
};

// ============ AI 产物详情（过程·思维链 / 结果·产出） ============
// 以"跑步机核心部件 2 年延保"为例的完整思维链与产出
export const ARTIFACT_DETAIL = {
  id: "2062353439",
  title: "跑步机核心部件延保产品设计",
  userQuery: "给跑步机核心部件设计延保方案：覆盖马达/控制板高故障，定价不超过客单价 12%，并完成核保。",
  // 本体网格覆盖维度
  ontology: [
    { dim: "商品", desc: "基础信息 · 故障率 · 价位段", on: true },
    { dim: "用户", desc: "评价 · 画像（评价产生需求）", on: true },
    { dim: "场景", desc: "使用需求 · 增值需求 · 售后履约", on: true },
    { dim: "市场", desc: "竞品行业 · 热点 · 延保大盘", on: true },
  ],
  dataSupport: 86, // 数据支撑率 %
  // 思维链步骤
  chain: [
    {
      kind: "task",
      title: "拆解任务",
      text: "承接商机洞察「跑步机核心部件缺口」，拆成两步：先归因故障结构与维修成本，再据此设计责任与定价。先问本体知识图谱——每个维度该查哪些数据。",
      tool: null,
    },
    {
      kind: "lookup",
      title: "查询本体知识图谱",
      tag: "知识图谱",
      args: "（ 延保 · 跑步机 · 各维度数据清单 ）",
      text: "图谱返回每维度可查数据：商品→故障率/维修成本/价位段；用户→差评聚类/购买动机；场景→使用强度/售后履约；市场→竞品延保/赔付大盘。",
      tool: "lookup",
    },
    {
      kind: "query",
      title: "查商品维度 · 故障结构",
      tag: "大数",
      args: "warranty_claims · 跑步机 · 12月",
      sql: "SELECT part, COUNT(*) AS cnt, AVG(repair_cost) AS avg_cost\nFROM warranty_claims\nWHERE category = '跑步机' AND period = 'last_12m'\nGROUP BY part ORDER BY cnt DESC;",
      text: "马达/变频器/主控板三类核心部件故障占比 31%，件均维修 ¥520，占整机均价 30%+，是高感知、高成本痛点。",
      tool: "query",
    },
    {
      kind: "query",
      title: "查市场维度 · 延保大盘基线",
      tag: "大数",
      args: "warranty_penetration · 跑步机 · 12月",
      sql: "SELECT month, penetration FROM warranty_penetration\nWHERE category='跑步机' ORDER BY month;",
      text: "跑步机延保渗透 2.1%，远低于 3C 大盘 ~8%，存在明显增量空间；现有产品多为整机保，未单独覆盖核心部件。",
      tool: "query",
    },
    {
      kind: "design",
      title: "责任设计与定价",
      text: "聚焦马达/变频器/主控板核心部件，排除人为与易损耗材；按客单价 12% 上限定价，费率 1.8%（低于品类警戒线 2.5%）。生成候选并交核保初筛。",
      tool: null,
    },
    {
      kind: "eval",
      title: "Evaluator 校验",
      text: "覆盖维度 ✓ 数据支撑 ✓ 责任边界清晰 ✓ 定价区间合理 ✓ 无系统性风险。通过核保初筛。",
      tool: null,
    },
  ],
  // 结果·产出 —— 方案卡
  result: {
    name: "跑步机核心部件 2 年延保",
    type: "延长保修（核心部件）· 单品",
    coverage: "运动户外 / 健身训练 / 跑步机（L3 类目）· 因果链可溯源",
    schemaPassed: true,
    core: { title: "核心责任", body: "马达 / 变频器 / 主控板 故障维修 · 2 年", tag: "商品" },
    fields: [
      { k: "增值服务一级分类", v: "延长保修", tag: "用户" },
      { k: "核保产品分类", v: "延长保修", tag: "" },
      { k: "有效期", v: "24 个月", tag: "用户" },
      { k: "等待期", v: "原厂保修到期起生效", tag: "" },
      { k: "履约方式", v: "上门 / 寄修", tag: "场景" },
      { k: "服务上限", v: "1 次 / 年 · 含工时配件", tag: "规则" },
      { k: "赔付比例", v: "100%", tag: "规则" },
      { k: "价位段", v: "2000-8000 元", tag: "市场" },
      { k: "费率", v: "1.8%", tag: "" },
      { k: "保费", v: "79.5 元", tag: "市场" },
    ],
    strategy:
      "核心部件延保聚焦马达与控制板（TOP 故障源、维修贵），排除人为与易损耗材，用最小赔付暴露换最高感知价值；有效期 24 个月卡在「原厂 1 年保修缺口 × 第 2 年故障高发」交集。定价取客单价 12% 上限内的 1.8% 费率，兼顾转化与承保利润。附：详情页延保入口点击率仅 1.1%（行业 ~3%）是当前渗透低的主因，建议同步做入口/锚点优化。",
  },
};

// 数据页趋势图多指标（可 Tab 切换的曲线）
export const ROLE_TREND_METRICS: Record<RoleKey, { key: string; name: string; unit: string; series: number[] }[]> = {
  solution: [
    { key: "plans", name: "方案数", unit: "套", series: [2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9, 11] },
    { key: "conv", name: "洞察→方案转化", unit: "%", series: [41, 43, 45, 46, 48, 49, 50, 51, 52, 53, 53, 54] },
    { key: "coverage", name: "类目覆盖率", unit: "%", series: [70, 71, 72, 74, 75, 76, 78, 79, 80, 81, 81, 82] },
  ],
  sales: [
    { key: "gmv", name: "延保 GMV", unit: "万元", series: [2680, 2810, 2950, 3120, 3260, 3380, 3510, 3680, 3820, 3990, 4120, 4280] },
    { key: "pen", name: "订单渗透率", unit: "%", series: [3.4, 3.5, 3.6, 3.6, 3.7, 3.8, 3.8, 3.9, 4.0, 4.0, 4.1, 4.1] },
    { key: "conv", name: "穿透转化率", unit: "%", series: [9.2, 9.4, 9.6, 9.8, 10.0, 10.2, 10.4, 10.6, 10.8, 11.0, 11.1, 11.3] },
  ],
  underwrite: [
    { key: "loss", name: "综合赔付率", unit: "%", series: [56, 57, 58, 59, 58, 60, 61, 63, 64, 66, 68, 63] },
    { key: "profit", name: "承保利润率", unit: "%", series: [20, 20.2, 20.5, 20.8, 21, 21.2, 21, 20.8, 21, 21.2, 21.3, 21.4] },
    { key: "case", name: "件均赔付", unit: "元", series: [380, 385, 390, 395, 398, 402, 405, 408, 410, 411, 412, 412] },
  ],
  quant: [
    { key: "inc", name: "策略增量 GMV", unit: "万元", series: [180, 220, 260, 300, 340, 380, 420, 470, 520, 560, 600, 640] },
    { key: "win", name: "显著胜出实验", unit: "个", series: [0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] },
    { key: "lift", name: "平均提升幅度", unit: "%", series: [5.1, 5.5, 6.0, 6.4, 6.8, 7.0, 7.3, 7.6, 7.9, 8.1, 8.3, 8.4] },
  ],
};

// ============ 可视化网页交付（HTML Artifact） ============
// 构建过程步骤
export const CANVAS_BUILD_STEPS = [
  "解析意图：把结论转成可交互可视化网页",
  "选择组件：指标卡 + 趋势图 + 方案对比表",
  "绑定数据：注入因果链与产出字段",
  "生成自包含 HTML（内联样式 + 轻交互）",
  "渲染预览，可下载 / 发布 / 提交待确认 Wiki",
];

// 演示用：自包含可交互 HTML（注入到 iframe srcDoc）
export const SAMPLE_ARTIFACT_HTML = `<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{--p:#6a5cf0;--p2:#8b7ff5;--ink:#241f33;--mut:#7d7896;--line:#ece9f7;}
*{box-sizing:border-box;margin:0;font-family:'Noto Sans SC',system-ui,sans-serif}
body{background:#fbfaff;color:var(--ink);padding:22px}
.h{display:flex;align-items:center;gap:10px;margin-bottom:4px}
.dot{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#5b5bd6,#8b7ff5)}
h1{font-size:19px;font-weight:800}
.sub{color:var(--mut);font-size:12px;margin-bottom:16px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}
.kpi{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px}
.kpi .l{font-size:11px;color:var(--mut)}
.kpi .v{font-size:22px;font-weight:800;margin-top:4px}
.kpi .d{font-size:11px;color:#22a07a;margin-top:2px}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:14px}
.card h3{font-size:13px;margin-bottom:10px}
.bars{display:flex;align-items:flex-end;gap:14px;height:140px;padding-top:8px}
.bar{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer}
.bar .col{width:100%;border-radius:8px 8px 0 0;background:linear-gradient(180deg,#8b7ff5,#6a5cf0);transition:.25s}
.bar:hover .col{filter:brightness(1.08);transform:translateY(-3px)}
.bar .lab{font-size:11px;color:var(--mut)}
.tabs{display:flex;gap:6px;margin-bottom:10px}
.tab{font-size:12px;padding:5px 12px;border-radius:8px;border:1px solid var(--line);background:#fff;cursor:pointer}
.tab.on{background:linear-gradient(135deg,#5b5bd6,#8b7ff5);color:#fff;border-color:transparent}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #f3f1fb}
th{color:var(--mut);font-weight:600}
.tag{display:inline-block;background:#eef2ff;color:#2e5bff;border-radius:5px;padding:1px 6px;font-size:10px}
.note{font-size:11px;color:var(--mut);margin-top:6px}
</style></head><body>
<div class="h"><div class="dot"></div><h1>跑步机核心部件延保 · 决策可视化</h1></div>
<div class="sub">Alpha 由你的问题实时生成 · 可交互 · 可下载为 HTML</div>
<div class="kpis">
<div class="kpi"><div class="l">主品月 GMV</div><div class="v">4.67亿</div><div class="d">运动户外/跑步机</div></div>
<div class="kpi"><div class="l">延保渗透</div><div class="v">2.1%</div><div class="d">大盘 ~8%</div></div>
<div class="kpi"><div class="l">核心部件故障占比</div><div class="v">31%</div><div class="d">马达/控制板</div></div>
<div class="kpi"><div class="l">建议保费</div><div class="v">¥79.5</div><div class="d">费率1.8%</div></div>
</div>
<div class="card">
<div class="tabs"><div class="tab on" onclick="sw(this,0)">故障结构</div><div class="tab" onclick="sw(this,1)">渗透对比</div></div>
<h3 id="ct">核心部件故障次数分布</h3>
<div class="bars" id="bars"></div>
<div class="note">点击柱子查看明细 · 数据来源：warranty_claims 近 12 月</div>
</div>
<div class="card">
<h3>方案字段</h3>
<table><tr><th>字段</th><th>取值</th><th>维度</th></tr>
<tr><td>核心责任</td><td>马达/变频器/主控板 2 年</td><td><span class="tag">商品</span></td></tr>
<tr><td>有效期</td><td>24 个月</td><td><span class="tag">用户</span></td></tr>
<tr><td>履约方式</td><td>上门/寄修</td><td><span class="tag">场景</span></td></tr>
<tr><td>价位段</td><td>2000-8000 元</td><td><span class="tag">市场</span></td></tr>
<tr><td>赔付比例</td><td>100%</td><td><span class="tag">规则</span></td></tr></table>
</div>
<script>
var data=[[ '马达',38],['变频器',27],['主控板',21],['显示屏',9],['其他',5]],
    pen=[['跑步机',2.1],['3C大盘',8.0],['手环',4.2],['扫地机',1.8]];
function draw(d){var max=Math.max.apply(0,d.map(function(x){return x[1]}));
 document.getElementById('bars').innerHTML=d.map(function(x){
  return '<div class=bar onclick="alert(\\''+x[0]+'：'+x[1]+'\\')"><div class=col style="height:'+(x[1]/max*120)+'px"></div><div class=lab>'+x[0]+'</div></div>'}).join('')}
function sw(el,i){var t=el.parentNode.children;for(var k=0;k<t.length;k++)t[k].className='tab';el.className='tab on';
 document.getElementById('ct').innerText=i?'各类目延保渗透率对比(%)':'核心部件故障次数分布';draw(i?pen:data)}
draw(data);
</script>
</body></html>`;
