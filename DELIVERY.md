# 交付说明 · 开发与测试报告

## 1. 交付物

| # | 内容 | 位置 |
| --- | --- | --- |
| 1 | 可运行的网站（可直接部署的静态产物） | `dist/` |
| 2 | 线上预览地址 | https://4mh3pxe5sj4ze.doubao.link/app/app_17kk1gdk4c8 （豆包网页，默认仅创建者可见） |
| 3 | 桌面端截图 | `screenshots/desktop-hero.png`、`screenshots/desktop-full.png` |
| 4 | 移动端截图 | `screenshots/mobile-hero.png`、`screenshots/mobile-full.png` |
| 5 | 源码与内容配置说明 | `src/`、`README.md`、`DESIGN.md` |
| 6 | 缺失素材与待确认清单 | 本文第 3 节 |

发布会话：`app_17kk1gdk4c8`，最终 release `7716841451100310772`（第二次发布，含移动端菜单修复），产物 9 个文件、1.06 MB。

## 2. 开发与测试报告

### 2.1 技术方案

单页静态站点，零运行时依赖：`src/data.js`（内容）+ `src/template.html`（结构）+ `src/styles.css`（样式）+ `src/main.js`（交互），由 `build.mjs` 合成一个自包含的 `dist/index.html`。

选择它而不是 React + Vite 的理由：

- 本页只有五个区块、三段内容数据，引入构建链带来的复杂度大于收益；
- 产物是单文件 HTML，可直接拖拽到任意静态托管（含 Cloudflare Pages），也可以一键发成豆包网页；
- 内容、结构、样式分离，后续换成 Vite/Astro 时 `data.js` 可以原样搬走。

字体内联：Newsreader / Inter / Noto Serif SC 均为 OFL 授权，按页面实际用字子集化（CJK 98 KB），以 base64 写入 CSS，页面不请求任何第三方字体 CDN。

### 2.2 对照 PRD 验收标准

- [x] 首页视觉：暖白纸感 + 衬线大标题 + 细线分隔 + 编号章节，无渐变/机器人/科技光效。
- [x] 个人品牌定位：Hero 明示 Independent AI Builder 与「From Ideas to Reality.」。
- [x] 三个项目均有展示入口（01/02/03），两张为真实产品截图，第三个为明确的建设中封面。
- [x] 已上线产品链接真实有效：`the-thingking-lab.pages.dev`、`duzheng-project.pages.dev`（均已实测 200）。
- [x] 产品截图真实；Football Edge 未提供地址，使用文字封面并标注 `In Development`，未伪造界面。
- [x] 项目内容由 `src/data.js` 驱动，增删作品不需改页面结构；`liveUrl` 为空时不渲染链接。
- [x] 商业合作方向：What I Do 四个方向 + 「如果你有一个值得实现的想法」邀请。
- [x] 联系方式可配置；当前无已确认渠道，故不展示任何账号，也不产生无效按钮。
- [x] 桌面 / 移动布局正常，无横向溢出（1440×900、390×844 实测 `scrollWidth == innerWidth`）。
- [x] 无占位图、无假数据、无空按钮。
- [x] 不依赖任何付费服务。
- [x] SEO：title、description、canonical（域名注入位）、og/twitter、1200×630 分享封面、favicon、JSON-LD、语义化标签。
- [x] 实际渲染测试两轮，见下。

### 2.3 测试矩阵

| 项目 | 结果 |
| --- | --- |
| 浏览器 | Chrome 143（Playwright 驱动真实 Chromium） |
| 视口 | 1440×900 @2x、390×844 @2x |
| 控制台错误 / 页面异常 | 0 |
| 图片加载 | 3/3 成功，`brokenImgs: 0` |
| 横向溢出 | 无（1600×1000 与 390 宽度均验证） |
| 链接 | 16 个锚点全部指向存在的区块；2 个外链返回 200 |
| 字体 | 5 个字体文件 loaded，无 FOUT 跳变 |
| 首屏体积 | HTML 255 KB（含内联字体），项目封面 96 KB（1600 版） |

### 2.4 两轮视觉优化

第一轮（初版渲染后）：

1. 关于区块左栏下方出现约 400px 空洞 → 增加 `NOW / 2026.12` 小档案（建设 Football Edge、读《逻辑学》、写英语材料），版面重新平衡。
2. 移动端项目封面用 4:3 裁切，产品标题被切掉 → 统一回 16:10，不再裁切。
3. 移动端 hero 元信息换行后行首出现孤立的「·」→ 改为两行块级排布。
4. 联系区块空态是一个灰底方框，像后台的空状态 → 改为细线 + 小标签的脚注样式。
5. Football Edge 封面同时存在「In Development」标签和 CSS 状态胶囊 → 去掉封面内的标签，状态统一由胶囊表达。

第二轮（细节）：

6. `.about-text p:first-child` 误命中 NOW 标签，导致 24px 衬线 → 改为直接子选择器，并提高标签选择器权重。
7. 移动端页脚品牌名与版权挤成两行 → 560px 以下改成单列。
8. 移动端 hero 研究图过大（显性抢焦点）→ 收到 280px。
9. 首屏导语在桌面端断在「问 / 题」之间 → 放宽到 37em 后单行收尾。

第三轮（交互测试）：

10. 移动端菜单原本是「下拉几行 + 页面内容透出」的半屏面板，点开后视觉断裂 → 改为整屏面板（`top/bottom:0`），底部补一行 `Independent AI Builder · 2026` 的注脚。
11. 整屏面板第一次改动后只剩一行链接：`header` 上的 `backdrop-filter` 会成为 `position: fixed` 子元素的包含块，面板高度被压成 0 → 移动端去掉毛玻璃、改实色背景，问题消失。
12. 打开菜单时锁定背景滚动（`overflow: hidden`），点击链接或按 Esc 关闭。

## 3. 缺失素材与待确认

1. **联系方式（唯一阻塞项）**：需要至少一个真实渠道（微信 / 邮箱 / GitHub / 小红书）。填进 `src/data.js` 的 `contact.channels` 后重新构建即可，页面结构不用动。在此之前联系区块只显示一行事实性说明。
2. **Football Edge 正式地址**：拿到后把 `liveUrl` 填上、`status` 改为 `live`，卡片会自动出现「访问产品」链接与 Live 胶囊。
3. **个人照片 / 生活摄影**：About & Life 已按纯文字排版完成，若提供照片可加一组编辑式图片列，不影响现有布局。
4. **是否需要英文版 / 更多项目**：V1.0 按 PRD 未做多语言与独立博客，架构上可直接扩展。
5. **正式域名**：绑定后执行 `npm run build -- --url=https://your-domain.com`，canonical 与 og:url 会自动带绝对地址；当前 og:image 使用相对路径，微信等平台要显示分享封面建议在正式域名下再发一次。

## 4. 几个自主决策

- **不伪造产品截图**：Football Edge 用同比例、同质量的深绿文字封面代替，状态明确标注建设中。
- **联系区块留空态**：宁可不展示，也不编造账号或邮箱；也不放会跳空的按钮。
- **截图范围**：产品封面保留产品自身的导航与首屏，让访客一眼看出这是真实上线的网站。
- **克制动效**：只做进入淡入与图片微缩放，尊重 `prefers-reduced-motion`。