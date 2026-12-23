/**
 * LXT Digital Space — 内容配置（唯一内容来源）
 * ------------------------------------------------------------------
 * 页面结构不在这里定义，只有内容。修改本文件后运行 `node build.mjs`，
 * dist/index.html 会按新内容重新生成，不需要动模板与样式。
 *
 * 语言：English-first。中文只保留座右铭的对照行与生活页的署名。
 *
 * 项目字段：id / index / title / category / summary / problem / built /
 *           role / coverImage / coverAlt / status / statusLabel / liveUrl
 * status: "live" 已上线 | "research" 研究项目（liveUrl 为空时不渲染链接）
 */

export const site = {
  name: 'LXT Digital Space',
  shortName: 'LXT',
  title: 'LXT Digital Space | AI Builder & Product Creator',
  description:
    'Independent AI Builder creating websites, MVPs, AI-powered applications, and digital products. Explore my work and start a project.',
  keywords:
    'LXT, Independent AI Builder, Product Creator, freelance developer, MVP, AI applications, data visualization, portfolio',
  lang: 'en',
  ogLocale: 'en_US',
  // 部署后由 `build.mjs --url=https://your-domain` 注入，用于 canonical / og:url / og:image 绝对地址
  url: '',
  ogImage: 'assets/og-cover.jpg',
  themeColor: '#FAFAF7',
  year: '2026'
};

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export const hero = {
  eyebrow: 'Independent AI Builder · Product Creator',
  titleLines: ['I turn ideas', 'into useful', '<em>digital products.</em>'],
  lede:
    'I design, build, and launch digital products with AI — from early concepts to practical websites, MVPs, and AI-powered tools. Working with founders, creators, and small teams to bring ideas to life.',
  primaryCta: { label: 'View My Work', href: '#work' },
  secondaryCta: { label: 'Start a Project', href: '#contact' },
  availability: 'Open to freelance projects and collaborations worldwide.',
  meta: ['Based in Nanning, China', 'Building independently with AI'],
  photo: {
    image: 'assets/portrait-main.jpg',
    alt: 'LXT standing on the pebble beach of the Li River, with Elephant Trunk Hill illustrated behind him'
  },
  figureCaption: { left: 'LXT', right: 'Guilin, China' }
};

export const work = {
  num: '01',
  eyebrow: 'Selected Work',
  title: "Things I&rsquo;ve <em>Built</em>.",
  intro: 'A collection of independent projects exploring ideas, technology, knowledge, and data.'
};

export const projects = [
  {
    id: 'pawverse',
    index: '01',
    title: 'PawVerse',
    category: 'Consumer Product · AI Image',
    summary:
      'A festive pet portrait studio: upload a photo of your pet, receive an AI-assisted Christmas portrait, card, and gift.',
    problem:
      'A personalised holiday portrait is slow and expensive to commission, while generic AI tools return pets that no longer look like the animal they belong to.',
    built:
      'A bilingual, no-signup flow with four styles and a private result link, where the upload-to-delivery path is finished by hand within a day, plus card and gift formats built on the same portrait.',
    role: 'Concept, brand, copy, interface design, and end-to-end build with AI-assisted development.',
    coverImage: 'assets/pawverse-cover.jpg',
    coverAlt: 'Screenshot of the PawVerse Christmas pet portrait homepage',
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://pawverse-lxt.pages.dev/en',
    linkLabel: 'pawverse-lxt.pages.dev'
  },
  {
    id: 'the-thinking-lab',
    index: '02',
    title: 'The Thinking Lab',
    category: 'Education · Knowledge Platform',
    summary: 'A bilingual learning platform exploring great minds, meaningful ideas, and personal growth.',
    problem:
      'Deep ideas are usually locked in long books. Readers who want to understand how great thinkers think have no structured path into them.',
    built:
      'A library-style platform: six parts and thirty-nine chapters per volume, with reading paths, summaries, and a design built for long-form focus.',
    role: 'Research, content architecture, design, and end-to-end build with AI-assisted development.',
    coverImage: 'assets/thinking-lab-cover.jpg',
    coverAlt: 'Screenshot of The Thinking Lab homepage',
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://the-thinking-lab.pages.dev/',
    linkLabel: 'the-thinking-lab.pages.dev'
  },
  {
    id: 'duzheng',
    index: '03',
    title: 'Duzheng | 读政',
    category: 'Research · Knowledge Platform',
    summary: 'A research-driven platform designed to make complex policy documents easier to understand.',
    problem:
      'Policy documents are dense and abstract. Readers need structure, context, and cross-reading before the text becomes usable.',
    built:
      'A four-step reading path — read it, read deeper, read wider, read for value — with topic libraries and an idea-research section for each document.',
    role: 'Research framework, editorial structure, design, and end-to-end build with AI-assisted development.',
    coverImage: 'assets/duzheng-cover.jpg',
    coverAlt: 'Screenshot of the Duzheng homepage',
    status: 'live',
    statusLabel: 'Live',
    liveUrl: 'https://duzheng-project.pages.dev/',
    linkLabel: 'duzheng-project.pages.dev'
  },
  {
    id: 'football-edge',
    index: '04',
    title: 'Football Edge',
    category: 'Data Analytics · Visualization',
    summary:
      'An experimental data research project exploring the relationship between public football sentiment and market odds.',
    problem:
      'Public sentiment and market pricing move separately, and the gap between them is hard to see without structured data.',
    built:
      'A data pipeline for multi-source collection and cleaning, a sentiment signal, and a visualization layer for reading divergence over time.',
    role: 'Independent research project: data collection, analytical framing, and interface design.',
    coverImage: 'assets/football-edge-cover.jpg',
    coverAlt: 'Typographic cover for Football Edge, a research project still in development',
    status: 'research',
    statusLabel: 'Research Project',
    liveUrl: null,
    linkLabel: 'Research project · no public address yet'
  }
];

export const services = {
  num: '02',
  eyebrow: 'Services',
  title: 'From Idea to <em>Execution</em>.',
  intro: 'I help turn ideas into practical digital experiences.',
  items: [
    {
      num: '01',
      title: 'Landing Pages &amp; Websites',
      desc: 'Clean, responsive websites designed to communicate your value and present your product professionally.'
    },
    {
      num: '02',
      title: 'MVP Prototyping',
      desc: 'Turn an early-stage idea into a working web prototype. Build essential features, test the core experience, and validate the concept before investing in a larger product.'
    },
    {
      num: '03',
      title: 'AI-Powered Web Applications',
      desc: 'Practical AI applications and lightweight tools that solve real problems instead of demonstrating technology.'
    },
    {
      num: '04',
      title: 'Data Dashboards &amp; Visualization',
      desc: 'Transform complex datasets into clear, useful, and interactive visual experiences.'
    },
    {
      num: '05',
      title: 'Website Improvements',
      desc: 'Fix layout issues, improve responsive design, refine the user experience, and make an existing website better.'
    }
  ],
  cta: { label: 'Have a Project in Mind? Let&rsquo;s Talk.', href: '#contact' }
};

export const process = {
  eyebrow: 'How I Work',
  title: 'Small Steps. <em>Real Products</em>.',
  steps: [
    { num: '01', title: 'Understand', desc: 'Understand the problem, the goals, and the people it is for.' },
    { num: '02', title: 'Define', desc: 'Clarify scope, features, deliverables, and timeline before building.' },
    { num: '03', title: 'Build', desc: 'Use modern tools and AI-assisted development to implement the solution.' },
    { num: '04', title: 'Deliver', desc: 'Test, refine, deploy, and hand over a working product.' }
  ]
};

export const about = {
  num: '03',
  eyebrow: 'About',
  title: 'An Independent Builder in the <em>AI Era</em>.',
  paragraphs: [
    'Hi, I&rsquo;m LXT.',
    'I&rsquo;m an independent AI Builder interested in the intersection of technology, creativity, and entrepreneurship.',
    'I believe AI is changing how products are imagined, designed, and built. My work revolves around three things:'
  ],
  pillars: [
    { label: 'Think', text: 'Explore ideas, understand problems, and look for opportunities worth pursuing.' },
    { label: 'Build', text: 'Turn concepts into real, working digital products.' },
    { label: 'Create', text: 'Make things that are useful, thoughtful, and meaningful.' }
  ],
  closing: [
    'I work with AI-assisted development tools such as Claude Code and Codex, combining independent thinking with rapid experimentation.',
    'I&rsquo;m particularly interested in building products that create real value rather than simply following technology trends. This space is a record of what I&rsquo;m learning, building, and discovering along the way.'
  ],
  now: {
    label: 'Now',
    date: '2026.12',
    items: [
      'Taking Football Edge from monitoring to visualization',
      'Reading Hegel&rsquo;s Science of Logic, one concept at a time',
      'Writing English learning material for middle schoolers'
    ]
  },
  // About 之后的一张生活照：放在座右铭右侧的小卡片里
  figure: {
    image: 'assets/life-river.jpg',
    alt: 'LXT sitting on a fallen tree across a river valley, surrounded by dense forest and green water',
    left: 'River valley',
    right: '2026'
  },
  // 右侧的「云端楼梯 + 一扇门」：整块可点，指向生活子页 dist/life.html
  door: {
    href: 'life.html',
    label: 'Step inside',
    aria: 'Step inside: open the LIFE cloud space'
  },
  quote: 'Keep it simple.<br>Make it beautiful.',
  quoteCn: '保持简单，做得好看。',
  signature: 'LXT'
};

export const contact = {
  num: '04',
  eyebrow: 'Contact',
  title: 'Have an Idea? <em>Let&rsquo;s Build It</em>.',
  paragraphs: [
    'Whether you&rsquo;re an early-stage founder, an independent creator, or a small business looking to build something new, I&rsquo;d love to hear about your project.',
    'You don&rsquo;t need a complete specification. Tell me what you&rsquo;re trying to build, and we can figure out the next step together.'
  ],
  // 邮件：mailto + 预填问题清单，降低沟通门槛
  email: {
    label: 'Email Me',
    value: 'leixianteng@outlook.com',
    subject: 'Project Inquiry — LXT Digital Space',
    body: [
      'What I want to build:',
      'Problem I am trying to solve:',
      'Expected timeline:',
      'Budget range (optional):'
    ]
  },
  // X 账号：value 与 href 都为空时不渲染按钮（不编造用户名）
  x: { label: 'Find Me on X', value: '@lxtbuilds', href: 'https://x.com/lxtbuilds' },
  openFor: [
    'Freelance development',
    'MVP collaborations',
    'AI product ideas',
    'Creative partnerships'
  ]
};

export const footer = {
  tagline: 'Think. Build. Create.',
  note: 'An independent journey into AI, technology, and meaningful digital products.'
};
