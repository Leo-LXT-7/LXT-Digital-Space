/**
 * LXT Digital Space — 内容配置（唯一内容来源）
 * ------------------------------------------------------------------
 * 页面结构不在这里定义，只有内容。修改本文件后运行 `npm run build`，
 * dist/index.html 会按新内容重新生成，不需要动模板与样式。
 *
 * 项目字段：id / index / title / subtitle / description / coverImage /
 *           coverAlt / highlights / status / statusLabel / liveUrl
 * status: "live" 已上线 | "building" 建设中（liveUrl 为空时不渲染链接）
 */

export const site = {
  name: 'LXT Digital Space',
  shortName: 'LXT',
  title: 'LXT Digital Space | Independent AI Builder',
  description:
    'LXT Digital Space 是独立 AI Builder 的个人数字空间：用 AI 与设计创造真实的数字产品 —— The Thinking Lab、读政、Football Edge。',
  keywords: 'LXT, Independent AI Builder, 独立开发者, AI 产品, 数字产品, 个人作品集, The Thinking Lab, 读政, Football Edge',
  lang: 'zh-CN',
  // 部署后由 `npm run build -- --url=https://your-domain` 注入，用于 canonical / og:url / og:image 绝对地址
  url: '',
  ogImage: 'assets/og-cover.jpg',
  themeColor: '#FAFAF7',
  year: '2026'
};

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'About &amp; Life', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export const hero = {
  eyebrow: 'Independent AI Builder',
  eyebrowCn: '独立创造者',
  titleLines: ['From Ideas', 'to <em>Reality.</em>'],
  cnHeadline: '将想法转化为真实的数字产品。',
  lede: '探索 AI、产品设计与技术之间的可能性，以独立创造者的方式解决真实问题。',
  primaryCta: { label: '查看我的作品', href: '#projects' },
  secondaryCta: { label: '联系与合作', href: '#contact' },
  meta: ['Based in Nanning, China', 'Building independently with AI'],
  photo: {
    image: 'assets/portrait-main.jpg',
    alt: 'LXT 站在漓江边的鹅卵石滩上，身后是象鼻山'
  },
  figureCaption: { left: 'FIG. 01', right: '桂林 · 2026' }
};

export const projectsSection = {
  num: '01',
  eyebrow: 'Selected Projects',
  eyebrowCn: '精选作品',
  title: 'Selected <em>Projects</em>',
  intro: '三个正在生长的真实产品。它们分别关于思想、政策与数据 —— 共同点是：都从一句话的想法开始，被做成了可以使用的东西。'
};

export const projects = [
  {
    id: 'the-thinking-lab',
    index: '01',
    title: 'The Thinking Lab',
    subtitle: '双语思想与学习平台',
    description:
      '融合伟大人物思想研究、双语阅读与英语学习的数字内容产品，让用户在探索思想的同时提升语言能力。',
    coverImage: 'assets/thinking-lab-cover.jpg',
    coverAlt: 'The Thinking Lab 网站首页真实截图',
    highlights: [
      '以人物为线索组织内容，单册 6 个部分、39 章',
      '中英双语深度阅读，兼顾思想理解与语言学习',
      '图书馆式结构，可持续扩充新的思想读本'
    ],
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://the-thingking-lab.pages.dev/'
  },
  {
    id: 'duzheng',
    index: '02',
    title: '读政',
    subtitle: '政策文献深度解读与思想研究平台',
    description:
      '将高度抽象的政策文献转化为结构化、可理解、具有实践参考价值的数字内容，连接政策理解、思想研究与治理实践。',
    coverImage: 'assets/duzheng-cover.jpg',
    coverAlt: '读政网站首页真实截图',
    highlights: [
      '「读懂 — 读深 — 读广 — 读出价值」四步阅读路径',
      '专题库与思想研究栏目，构成一份文件的完整认知地图',
      '面向国企与公共组织管理人员的深度研究内容'
    ],
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://duzheng-project.pages.dev/'
  },
  {
    id: 'football-edge',
    index: '03',
    title: 'Football Edge',
    subtitle: '足球市场数据监测与可视化平台',
    description:
      '通过多源数据采集、市场情绪监测及可视化分析，观察大众情绪与市场定价之间的背离现象。',
    coverImage: 'assets/football-edge-cover.jpg',
    coverAlt: 'Football Edge 项目封面，当前为建设中状态',
    highlights: [
      '多源数据采集与清洗，建立可追溯的数据基础',
      '市场情绪监测，观察情绪与定价之间的背离',
      '围绕数据的分析与可视化界面'
    ],
    status: 'building',
    statusLabel: 'In Development',
    liveUrl: null
  }
];

export const practice = {
  num: '02',
  eyebrow: 'What I Do',
  eyebrowCn: '能力与合作',
  title: 'What <em>I Do</em>',
  lede: '用 AI 创造有价值的数字产品。',
  items: [
    {
      num: '01',
      title: 'Digital Products',
      cn: '数字产品',
      desc: '网站、个人品牌网站及数字产品的设计与开发。'
    },
    {
      num: '02',
      title: 'AI Applications',
      cn: 'AI 应用',
      desc: 'AI 应用、智能工具及自动化工作流的构建。'
    },
    {
      num: '03',
      title: 'Data &amp; Visualization',
      cn: '数据与可视化',
      desc: '数据采集、监测、分析与可视化平台。'
    },
    {
      num: '04',
      title: 'Knowledge Systems',
      cn: '知识系统',
      desc: '数字知识库、专业内容平台及知识管理系统。'
    }
  ],
  note: '如果你有一个值得实现的想法，欢迎与我交流。',
  cta: { label: '聊聊想法', href: '#contact' }
};

export const about = {
  num: '03',
  eyebrow: 'About &amp; Life',
  eyebrowCn: '关于与生活',
  title: 'About <em>&amp; Life</em>',
  paragraphs: [
    '我是一名独立 AI Builder，关注人工智能、产品创新、思想研究与个人成长。',
    '我享受从一个模糊的想法出发，通过研究、设计与技术实现，将它逐步转化为真实产品的过程。',
    '我相信，AI 不只是提高效率的工具，更为个人创造者提供了新的可能性。'
  ],
  now: {
    label: 'Now',
    date: '2026.12',
    items: ['把 Football Edge 从监测做到可视化', '读黑格尔《逻辑学》，做概念笔记', '为初中生写英语学习材料']
  },
  // About 之后的一张生活照；替换时保持 3:2 比例即可
  figure: {
    image: 'assets/life-ridge.jpg',
    srcset: 'assets/life-ridge.jpg 1600w, assets/life-ridge-2400.jpg 2400w',
    alt: 'LXT 坐在山脊的岩石上，日落前的天空',
    left: 'FIG. 02',
    right: '山脊 · 2026'
  },
  // About 收尾图：山顶举旗，原色，只压了旗面的红
  closeFigure: {
    image: 'assets/ridge-flag.jpg',
    alt: 'LXT 站在山顶的岩石上举着一面白旗，脚下是层叠的山谷',
    left: 'FIG. 03',
    right: '山顶 · 2026'
  },
  themes: [
    { num: '01', title: 'AI &amp; Technology', desc: '持续试验新的模型与工具，把 AI 当作创作与工程的一部分。' },
    { num: '02', title: 'Reading &amp; Thinking', desc: '长期阅读思想类文本，关心概念如何被建立、又如何被推导。' },
    { num: '03', title: 'Learning &amp; Growth', desc: '英语学习与教学，是我理解世界的另一种方式。' },
    { num: '04', title: 'Life &amp; Exploration', desc: '在城市日常里找素材：街道、书店、球场。' }
  ],
  quote: 'Keep it simple.<br>Make it beautiful.<br>Ship fast.',
  quoteCn: '保持简单，做得好看，快速上线。',
  signature: 'LXT'
};

export const contact = {
  num: '04',
  eyebrow: 'Contact',
  eyebrowCn: '联系与合作',
  title: 'Let’s build<br><em>something</em> together.',
  cn: '欢迎交流 AI、产品创新与独立创造，也欢迎探讨商业合作。',
  openFor: ['商业合作', '岗位机会', '同行交流'],
  // 只填真实信息；value 为空则不展示该渠道，也不渲染任何按钮
  channels: [
    { key: 'wechat', label: '微信', value: '', copy: true },
    { key: 'email', label: '邮箱', value: '1317365184@qq.com', copy: true },
    { key: 'github', label: 'GitHub', value: '', href: '' },
    { key: 'xiaohongshu', label: '小红书', value: '', href: '' }
  ],
  pendingNote: '微信、邮箱、GitHub 与小红书入口正在整理，稍后开放。'
};

export const footer = {
  note: 'Designed &amp; built independently with AI.'
};