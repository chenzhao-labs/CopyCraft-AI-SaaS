// ============================================================
// 假数据 — AI 营销文案 SaaS（CopyCraft 中文版）
// 所有数据均为静态 Mock，无需真实 API。
// ============================================================

// ---- 套餐 ----
export const PLANS = [
  {
    id: "free",
    name: "免费版",
    description: "零成本体验，无需信用卡。",
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      "每日 5 次生成",
      "基础语气与渠道",
      "一键复制文案",
      "7 天历史记录",
    ],
    highlighted: false,
    cta: "免费开始",
  },
  {
    id: "pro",
    name: "专业版",
    description: "适合独立开发者和个人营销人。",
    priceMonthly: 19,
    priceYearly: 190,
    features: [
      "无限次生成",
      "全部语气与渠道",
      "30 天历史记录",
      "导出 PDF / DOCX",
      "优先客服支持",
      "高级 AI 模型",
    ],
    highlighted: true,
    cta: "开始专业版试用",
  },
  {
    id: "team",
    name: "团队版",
    description: "适合小团队规模化产出内容。",
    priceMonthly: 49,
    priceYearly: 490,
    features: [
      "专业版全部功能",
      "5 个团队席位",
      "共享历史与模板",
      "管理后台面板",
      "API 接口访问",
      "专属客服支持",
    ],
    highlighted: false,
    cta: "联系销售",
  },
];

// ---- 常见问题 ----
export const FAQ_ITEMS = [
  {
    q: "CopyCraft 是什么？",
    a: "CopyCraft 是一个 AI 驱动的营销文案生成器，帮助你在几秒钟内创建高转化的广告、落地页、社交媒体帖子和邮件。选择渠道、设定语气、描述你的产品，剩下的交给 AI。",
  },
  {
    q: "它和 ChatGPT 有什么不同？",
    a: "CopyCraft 专为营销文案打造。不是空白的聊天框，而是结构化输入（产品、受众、渠道、语气），引导 AI 每次产出稳定、符合品牌调性的结果。内置历史记录、模板和团队协作功能。",
  },
  {
    q: "可以随时取消吗？",
    a: "可以。你可以随时在套餐页面降级或取消订阅。你的数据仍然可以访问，不会再次扣费。",
  },
  {
    q: "使用的是哪个 AI 模型？",
    a: "专业版和团队版使用我们最强的模型（GPT-4o 级别）。免费版使用快速轻量模型。模型适配层允许我们随时升级或切换模型，用户无感知。",
  },
  {
    q: "我的数据安全吗？",
    a: "绝对安全。所有数据在传输和存储中均加密。我们绝不会用你的文案训练模型。你的历史记录仅自己可见（团队版可团队内共享）。",
  },
  {
    q: "支持哪些语言？",
    a: "目前支持中文和英文。日文、西班牙语、法语、德语预计 Q3 上线。AI 偶尔也能产出其他语言，但质量不一。",
  },
  {
    q: "支持退款吗？",
    a: "付费后 7 天内不满意，发邮件给客服即可全额退款，无需解释。",
  },
];

// ---- 渠道 & 语气 ----
export const CHANNELS = [
  { id: "landing-page", label: "落地页", icon: "Layout" },
  { id: "social-post", label: "社交媒体", icon: "Share2" },
  { id: "email", label: "邮件营销", icon: "Mail" },
  { id: "google-ad", label: "搜索广告", icon: "Search" },
  { id: "facebook-ad", label: "信息流广告", icon: "Image" },
  { id: "blog-intro", label: "博客开篇", icon: "FileText" },
  { id: "product-desc", label: "产品描述", icon: "Package" },
  { id: "video-script", label: "视频脚本", icon: "Video" },
];

export const TONES = [
  { id: "professional", label: "专业" },
  { id: "casual", label: "轻松" },
  { id: "persuasive", label: "说服力" },
  { id: "witty", label: "幽默" },
  { id: "empathetic", label: "共情" },
  { id: "urgent", label: "紧迫感" },
  { id: "luxury", label: "高端" },
  { id: "technical", label: "技术风" },
];

// ---- 示例生成结果 ----
export const SAMPLE_RESULT = {
  id: "gen-001",
  title: "落地页 Hero — 智联任务Pro",
  channel: "落地页",
  tone: "专业",
  createdAt: "2026-07-13T10:32:00Z",
  content: `# 别再让手动任务追踪偷走你的时间

**智联任务Pro 把混乱变清晰——自动排优先级、分配、交付，覆盖整个团队。**

---

### 你太熟悉的痛点
- 没完没了的群聊消息争论"谁在做什么"
- 截止日期溜走，因为没人看到更新
- 每周 40% 的时间花在协调上，而不是创造上

### 智联任务Pro 如何解决
- **一个看板**——每项任务、每个成员、每个截止日期。无需翻找。
- **自动优先级**——AI 根据紧急度、依赖关系和团队容量智能排序。
- **更快交付**——使用智联任务Pro 的团队首月错过截止日期的次数减少 35%。

> "我们把站会从 30 分钟缩短到 5 分钟。智联任务Pro 让异步协作真正跑起来了。" —— 陈敏，极光科技 CTO

**开启 14 天免费试用。无需信用卡。随时可取消。**

[免费试用智联任务Pro →](/app/register)`,
};

// ---- 历史记录 ----
export const HISTORY_ITEMS = [
  {
    id: "h-001",
    title: "落地页 Hero — 智联任务Pro",
    channel: "落地页",
    tone: "专业",
    createdAt: "2026-07-13T10:32:00Z",
    preview: "别再让手动任务追踪偷走你的时间。智联任务Pro 把混乱变清晰……",
  },
  {
    id: "h-002",
    title: "小红书种草 — 花漾护肤新品上市",
    channel: "社交媒体",
    tone: "轻松",
    createdAt: "2026-07-12T15:18:00Z",
    preview: "姐妹们！你的皮肤在喊救命。🌿 花漾三步曲，28 天焕肤见证……",
  },
  {
    id: "h-003",
    title: "欢迎邮件 — SaaS 新手引导流程",
    channel: "邮件营销",
    tone: "共情",
    createdAt: "2026-07-11T09:05:00Z",
    preview: "嗨 {{用户名}}！你做了一个超棒的决定。下面是快速上手指南……",
  },
  {
    id: "h-004",
    title: "搜索广告 — 开发者大会 2026 早鸟票",
    channel: "搜索广告",
    tone: "紧迫感",
    createdAt: "2026-07-10T14:50:00Z",
    preview: "早鸟优惠周五截止！开发者大会 2026 立减 40%——最大规模的独立开发者……",
  },
  {
    id: "h-005",
    title: "博客开篇 — 为什么 AI 不会取代营销人",
    channel: "博客开篇",
    tone: "幽默",
    createdAt: "2026-07-09T08:20:00Z",
    preview: "机器人来了！开玩笑的——它们自从有了拼写检查就没离开过……",
  },
  {
    id: "h-006",
    title: "信息流广告 — 鲜厨到家家庭套餐",
    channel: "信息流广告",
    tone: "说服力",
    createdAt: "2026-07-08T11:45:00Z",
    preview: "20 分钟上桌，零压力。鲜厨到家家庭套餐：每周 4 餐，食材按份配好……",
  },
];

// ---- 后台：总览数据 ----
export const ADMIN_OVERVIEW = {
  totalUsers: 1284,
  activeUsers: 376,
  totalGenerations: 28450,
  todayGenerations: 342,
  mrr: 8430,
  conversionRate: 8.4,
  refundRate: 1.2,
  avgGenerationTime: 2.8,
  successRate: 97.3,
};

// ---- 后台：用户列表 ----
export const ADMIN_USERS = [
  {
    id: "u-001",
    email: "alice@startup.io",
    plan: "专业版",
    status: "active",
    generations: 234,
    joinedAt: "2026-05-12",
    lastActive: "2026-07-13T09:15:00Z",
  },
  {
    id: "u-002",
    email: "bob@agency.co",
    plan: "团队版",
    status: "active",
    generations: 1890,
    joinedAt: "2026-03-22",
    lastActive: "2026-07-13T10:02:00Z",
  },
  {
    id: "u-003",
    email: "carol@freelance.com",
    plan: "免费版",
    status: "active",
    generations: 45,
    joinedAt: "2026-07-01",
    lastActive: "2026-07-12T18:30:00Z",
  },
  {
    id: "u-004",
    email: "dave@devshop.net",
    plan: "专业版",
    status: "active",
    generations: 567,
    joinedAt: "2026-04-18",
    lastActive: "2026-07-13T08:47:00Z",
  },
  {
    id: "u-005",
    email: "eve@marketkit.org",
    plan: "专业版",
    status: "suspended",
    generations: 102,
    joinedAt: "2026-06-05",
    lastActive: "2026-06-30T14:00:00Z",
  },
  {
    id: "u-006",
    email: "frank@sideproject.xyz",
    plan: "免费版",
    status: "active",
    generations: 12,
    joinedAt: "2026-07-10",
    lastActive: "2026-07-11T20:00:00Z",
  },
  {
    id: "u-007",
    email: "grace@content.studio",
    plan: "团队版",
    status: "active",
    generations: 3401,
    joinedAt: "2026-01-15",
    lastActive: "2026-07-13T09:58:00Z",
  },
];

// ---- 后台：生成记录 ----
export const ADMIN_GENERATIONS = [
  {
    id: "g-001",
    user: "alice@startup.io",
    channel: "落地页",
    tone: "专业",
    status: "success",
    tokens: 1240,
    createdAt: "2026-07-13T10:32:00Z",
  },
  {
    id: "g-002",
    user: "bob@agency.co",
    channel: "社交媒体",
    tone: "轻松",
    status: "success",
    tokens: 890,
    createdAt: "2026-07-13T10:15:00Z",
  },
  {
    id: "g-003",
    user: "grace@content.studio",
    channel: "邮件营销",
    tone: "共情",
    status: "success",
    tokens: 1560,
    createdAt: "2026-07-13T09:58:00Z",
  },
  {
    id: "g-004",
    user: "carol@freelance.com",
    channel: "搜索广告",
    tone: "紧迫感",
    status: "failed",
    tokens: 0,
    createdAt: "2026-07-13T09:30:00Z",
    error: "免费版每日额度已用完",
  },
  {
    id: "g-005",
    user: "dave@devshop.net",
    channel: "博客开篇",
    tone: "幽默",
    status: "success",
    tokens: 2100,
    createdAt: "2026-07-12T16:45:00Z",
  },
  {
    id: "g-006",
    user: "bob@agency.co",
    channel: "视频脚本",
    tone: "说服力",
    status: "success",
    tokens: 3400,
    createdAt: "2026-07-12T14:20:00Z",
  },
  {
    id: "g-007",
    user: "grace@content.studio",
    channel: "产品描述",
    tone: "高端",
    status: "success",
    tokens: 780,
    createdAt: "2026-07-12T11:05:00Z",
  },
];

// ---- 后台：支付订单 ----
export const ADMIN_BILLING = [
  {
    id: "pay-001",
    user: "alice@startup.io",
    plan: "专业版",
    cycle: "月付",
    amount: 19.0,
    status: "paid",
    date: "2026-07-13",
  },
  {
    id: "pay-002",
    user: "bob@agency.co",
    plan: "团队版",
    cycle: "年付",
    amount: 490.0,
    status: "paid",
    date: "2026-07-10",
  },
  {
    id: "pay-003",
    user: "dave@devshop.net",
    plan: "专业版",
    cycle: "月付",
    amount: 19.0,
    status: "paid",
    date: "2026-07-08",
  },
  {
    id: "pay-004",
    user: "eve@marketkit.org",
    plan: "专业版",
    cycle: "月付",
    amount: 19.0,
    status: "refunded",
    date: "2026-07-05",
    refundReason: "用户申请退款——不满意",
  },
  {
    id: "pay-005",
    user: "grace@content.studio",
    plan: "团队版",
    cycle: "月付",
    amount: 49.0,
    status: "paid",
    date: "2026-07-01",
  },
  {
    id: "pay-006",
    user: "frank@sideproject.xyz",
    plan: "专业版",
    cycle: "月付",
    amount: 19.0,
    status: "failed",
    date: "2026-06-28",
    error: "银行卡扣款失败——余额不足",
  },
  {
    id: "pay-007",
    user: "bob@agency.co",
    plan: "团队版",
    cycle: "年付",
    amount: 490.0,
    status: "paid",
    date: "2026-06-15",
  },
];

// ---- Dashboard 投放渠道 ----
export const DASHBOARD_CHANNELS = [
  { id: "website", label: "官网", icon: "🏠" },
  { id: "moments", label: "朋友圈", icon: "💬" },
  { id: "xiaohongshu", label: "小红书", icon: "📕" },
  { id: "douyin", label: "抖音", icon: "🎵" },
  { id: "email", label: "邮件", icon: "📧" },
];

// ---- Dashboard Mock 生成结果 ----
export interface DashboardResult {
  mainTitle: string;
  subtitle: string;
  cta: string;
  shortCopies: string[];
  longCopy: string;
}

export const DASHBOARD_MOCK_RESULT: DashboardResult = {
  mainTitle: "智联任务Pro — 让团队协作告别混乱",
  subtitle: "自动排优先级、智能分配、实时同步，一个看板掌控全团队进度",
  cta: "免费试用 14 天，无需信用卡 →",
  shortCopies: [
    "⏱️ 还在用表格管项目？智联任务Pro 帮你自动排期、一键分配，团队效率翻倍。",
    "🚀 从「谁在做什么」到「已经做完了」——智联任务Pro，让每个 deadline 稳稳落地。",
    "💡 每周省下 10 小时协调时间。异步协作 + AI 优先级排序，小团队也能跑出大厂节奏。",
  ],
  longCopy: `# 别再让手动任务追踪偷走你的时间

**智联任务Pro 把混乱变清晰——自动排优先级、分配、交付，覆盖整个团队。**

---

### 你的团队是否也面临这些问题？

- 没完没了的群聊消息，就为了确认"谁在做什么"
- 截止日期悄悄溜走，因为没人看到全局进度
- 每周花 40% 的时间在同步和协调上，而不是真正产出

### 智联任务Pro 如何帮你解决

1. **一个看板，全局可见**——每项任务、每个负责人、每个截止日期，一目了然。不再需要翻聊天记录。

2. **AI 智能排优先级**——根据紧急度、依赖关系和团队容量，自动推荐最优执行顺序。

3. **异步协作，减少会议**——状态更新、评论、文件共享全部沉淀在看板里，站会从 30 分钟缩短到 5 分钟。

> "我们把站会从 30 分钟缩短到 5 分钟。智联任务Pro 让异步协作真正跑起来了。"
> —— 陈敏，极光科技 CTO

### 为什么选择智联任务Pro？

- 上手零门槛，5 分钟完成团队配置
- 与飞书、企业微信、钉钉无缝集成
- 数据加密存储，SOC 2 合规
- 免费版支持 3 人团队无限使用

**开启 14 天免费试用。无需信用卡。随时可取消。**

[免费试用智联任务Pro →](/app/register)`,
};
