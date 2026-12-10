# LXT Digital Space

一个独立 AI Builder 的个人数字空间 —— 静态、零运行时依赖，一个首页加一间「门后的房间」。

**线上地址：https://lxt-digital-space.pages.dev/**

## 这是什么

它不是产品官网，也不是博客，而是一本「编辑式活页作品集」。

页面只做一件事：用尽量少的装饰，把「我在做什么、做成了什么、怎么联系我」讲清楚。暖白纸感底色、衬线大标题、1px 细线分隔、编号章节、大量留白——视觉语言更接近一本排版克制的小册子，而不是常见的科技产品落地页。全站只用一种强调色（深绿 `#31594D`），单个视口内的强调面积不超过 3%。

三条自我约束写在这里，也写进了 `AGENTS.md`：

1. 不用圆角卡片堆砌区块，结构靠留白、细线、栅格和字号层级建立。
2. 不用 AI 科技风视觉（渐变、机器人、发光芯片、粒子）。
3. 不虚构任何人物、成绩、客户与数据。

## 页面结构

单页五段，锚点即导航：

| 区块 | 锚点 | 内容 |
| --- | --- | --- |
| Hero | `#top` | 定位语「From Ideas to Reality.」、主行动按钮、人像小卡片 |
| Selected Projects | `#projects` | 三个真实产品，编号 01–03，带真实截图与状态 |
| What I Do | `#practice` | 四个能力方向：数字产品、AI 应用、数据可视化、知识系统 |
| About & Life | `#about` | 自我陈述、Now 小档案、可点击的「门」插画、两张生活摄影 |
| Contact | `#contact` | 联系渠道、合作方向 |

About 区右侧那扇门通向一间独立的房间：`/life.html`，十二张生活卡片悬在云海之上，可拖动环视、点击聚焦。它跑 Three.js，视觉语言与首页刻意不同（冷灰蓝天 / 纸白卡片），属于「门后的另一个次元」。

## 技术栈

原生 HTML / CSS / JS，配一个约 300 行的 Node 构建脚本。**没有任何 npm 依赖。**

```
src/data.js       内容（唯一数据源）
src/template.html 结构（{{TOKEN}} 占位）
src/styles.css    样式（设计 token 在 :root）
src/main.js       交互（滚动状态、菜单、淡入、复制）
src/life/life.html  生活子页（Three.js 场景，样式与脚本内联，独立视觉语言）
        ↓  node build.mjs
dist/index.html   首页产物：CSS/JS/字体全部内联
dist/life.html    生活页产物：引用 assets/ 下的 three 与媒体
dist/assets/*     图片、视频、three.module.min.js
dist/_headers     Cloudflare 缓存与安全头
```

首页依旧零依赖、单文件自包含（字体 base64 内联，约 254 KB）。唯一引入的运行时库是 `three.module.min.js`（r160，MIT，670 KB），只在 `/life.html` 加载，首页不请求它。媒体和它都走 `assets/` 的内容哈希指纹。

为什么不用 React + Vite：这个站点只有五个区块、三段结构化数据，引入构建链带来的复杂度大于收益。产物是单文件 HTML，可以直接丢到任意静态托管；而内容层是纯数据对象，将来真要迁到 Astro 或 Vite，`src/data.js` 可以原样搬走。

字体是 Newsreader、Inter、Noto Serif SC，全部 SIL Open Font License 1.1，按页面实际用字子集化后以 base64 内联——页面不请求任何第三方字体 CDN，也没有 FOUT 跳变。

## 本地运行

需要 Node 22（`.node-version` 已固定）。无需 `npm install`。

```bash
npm run build      # 生成 dist/index.html
npm run preview    # 本地预览 http://localhost:4321
npm run fonts      # 改了中文文案后重新子集化字体（需 pip install fonttools brotli）
npm run build -- --url=https://your-domain.com   # 手动指定域名
```

`tools/` 下另有几个一次性脚本：`build_images.py` 生成 1600px 响应式封面，`make-wordmark.mjs` 把 Bodoni Moda 的「LXT」转成 SVG 路径，`serve.mjs` 是零依赖静态服务器。

## 更新内容

日常只需改 `src/data.js`，然后 `npm run build`。页面结构不用动。

**项目卡片字段**

| 字段 | 说明 |
| --- | --- |
| `id` | 锚点 id（`#project-<id>`） |
| `index` | 序号 `01`–`03` |
| `title` / `subtitle` | 名称与一句话定位 |
| `description` | 解决的问题，2–3 行 |
| `coverImage` | `assets/` 下的相对路径，16:10、3200×2000 |
| `coverAlt` | 图片描述（无障碍与 SEO） |
| `highlights` | 三条亮点 |
| `status` | `live`（渲染产品链接）或 `building`（不渲染链接） |
| `statusLabel` | 图上状态标签 |
| `liveUrl` | 产品地址；`building` 时填 `null` |

新增第四个作品：`projects` 数组追加一项，封面图放进 `assets/`，`npm run build` 即可。

**联系方式**

改 `contact.channels`，`value` 为空则不渲染该渠道。**不要填未经确认的账号。**

```js
{ key: 'github', label: 'GitHub', value: '@Leo-LXT-7', href: 'https://github.com/Leo-LXT-7' }
```

## 部署

生产环境是 Cloudflare Pages，直连 GitHub 仓库：

- 构建命令：`node build.mjs`
- 输出目录：`dist`
- 生产分支：`main`
- Node 版本：22（`.node-version`）

push 到 `main` 后约 45–50 秒自动上线。

### 缓存策略

构建会自动生成 `dist/_headers`，原则是「HTML 回源校验、静态资源长缓存」：

- `/`、`/index.html`、`/life`、`/life.html`：`max-age=0, must-revalidate` —— 内容一改立刻生效；
- `/assets/*`：`max-age=31536000, immutable` —— 图片走边缘缓存，首字节稳定；
- 同时附带 `X-Content-Type-Options`、`Referrer-Policy`、`X-Frame-Options`、`Permissions-Policy`、`COOP`。

因为资源长缓存一年，构建会给每张图片追加内容哈希：`portrait-main.jpg?v=a0984e42`。图片内容一变，URL 就变，缓存自然失效——不需要让访客手动清缓存。

域名只在两处出现：本文件上方的线上地址，以及 `build.mjs` 的 `DEFAULT_SITE_URL`（canonical / og:url / og:image / JSON-LD 的唯一真源）。绑定自有域名时改 `DEFAULT_SITE_URL` 并更新本节即可。

## 设计系统速查

| 项 | 值 |
| --- | --- |
| 底色 | `#FAFAF7`（纸）/ `#F3F2EC` / `#EDEBE3` |
| 墨色 | `#171614` / `#3B3934` / `#6F6C64` |
| 线 | `#E2E0D8` / `#CFCCC1` |
| 强调 | `#31594D` / `#24443B` |
| 容器 | 1240px + `clamp(20px, 5vw, 64px)` |
| 断点 | 1080 / 860 / 560 / 400 |

完整的排版、栅格与动效规范见 `DESIGN.md`。

## Roadmap

- [ ] **补齐联系渠道**：微信 / GitHub / 小红书，目前只有邮箱。
- [ ] **项目补硬信息**：每张卡片加「时间 · 角色 · 结果」，现在只回答了「是什么」。
- [ ] **Football Edge 上线**：拿到地址后填 `liveUrl`、`status` 改 `live`。
- [ ] **更新分享封面**：`og-cover.jpg` 还是早期合成图，未跟上人像与字标。
- [ ] **图片转 WebP**：桌面端首屏外仍有约 870KB JPEG，可压到 300KB 左右。
- [ ] **清理残留**：`favicon.svg`、`favicon-180.png` 已不被引用；`inter-500` 内联但全站未用。
- [ ] **简历 PDF**：页面写了「Open for 岗位机会」，需要一份可下载的经历。
- [ ] **自有域名**：替换 `pages.dev` 地址，利于印在简历上。

## 许可

字体：Newsreader、Inter、Noto Serif SC 均为 SIL Open Font License 1.1。
Three.js r160：MIT。
产品截图与生活摄影版权归本人或各产品所有，仅用于本站展示。