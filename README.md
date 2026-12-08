# LXT Digital Space

Independent AI Builder 的个人数字空间 —— 单页静态站点，零运行时依赖。

线上预览（豆包网页，仅创建者可见）：见交付消息中的链接。

## 目录

```
LXT Digital Space/
├─ src/
│  ├─ data.js          ← 唯一内容来源（项目、能力、关于、联系方式）
│  ├─ template.html    ← 页面结构（含 {{TOKEN}} 占位）
│  ├─ styles.css       ← 全部视觉样式
│  └─ main.js          ← 交互：滚动状态、菜单、淡入、章节高亮、复制
├─ assets/
│  ├─ thinking-lab-cover.jpg    3200×2000 项目封面（真实截图）
│  ├─ duzheng-cover.jpg         3200×2000
│  ├─ football-edge-cover.jpg   3200×2000（自制文字封面）
│  ├─ *-1600.jpg                1600×1000 响应式版本
│  ├─ og-cover.jpg              1200×630 分享封面
│  ├─ favicon.svg / favicon-180.png
│  ├─ fonts/                    子集化 woff2（构建时内联）
│  └─ fonts-src/                字体源文件（OFL，勿删，重新子集化时需要）
├─ tools/
│  ├─ subset_fonts.py   ← 字体子集化
│  ├─ build_images.py   ← 生成 1600px 响应式图片
│  ├─ serve.mjs         ← 本地预览
│  └─ art/              ← 封面与分享图的视觉稿（可重新渲染）
├─ dist/                ← 构建产物（部署这个目录）
├─ screenshots/         ← 桌面 / 移动端验收截图
├─ build.mjs            ← 构建脚本
├─ DESIGN.md / README.md / DELIVERY.md
```

## 命令

```bash
npm run build                 # 生成 dist/index.html（自包含，字体已内联）
npm run build -- --url=https://your-domain.com   # 同时注入 canonical 与绝对 og:url
npm run preview               # 本地预览 http://localhost:4321
npm run fonts                 # 改了中文文案后重新子集化字体（需 pip install fonttools brotli）
```

`build` 之后如果没有重新 `fonts`，新增的中文字会回退到系统宋体 —— 视觉上能接受，但不是设计稿里的字形。

## 更新内容

只改 `src/data.js`，然后 `npm run build`。页面结构不需要动。

**项目卡片字段**

| 字段 | 说明 |
| --- | --- |
| `id` | 锚点 id（`#project-<id>`） |
| `index` | 序号，`01`–`03` |
| `title` / `subtitle` | 名称与一句话定位 |
| `description` | 解决的问题，2–3 行 |
| `coverImage` | `assets/` 下的相对路径，16:10 |
| `coverAlt` | 图片描述（无障碍与 SEO） |
| `highlights` | 三条亮点，字符串数组 |
| `status` | `live`（已上线，渲染产品链接）或 `building`（建设中，不渲染链接） |
| `statusLabel` | 图上的状态标签，如 `Live` / `In Development` |
| `liveUrl` | 产品地址；`building` 时留 `null` |

新增第四个作品：在 `projects` 数组里追加一项，并把封面图放进 `assets/`（16:10，3200×2000），`npm run build` 即可。

**联系方式**

打开 `src/data.js` 的 `contact.channels`，把 `value`（以及外链渠道的 `href`）填上真实信息：

```js
{ key: 'email', label: '邮箱', value: 'you@example.com', copy: true }
{ key: 'github', label: 'GitHub', value: '@yourname', href: 'https://github.com/yourname' }
```

填了就渲染成可点击/可复制的渠道按钮；全部为空时只显示一行说明，不出现无效按钮。**不要填未经确认的账号。**

## 部署

站点是纯静态文件，`dist/` 即全部产物：

- **Cloudflare Pages**：新建项目 → 直连 Git 仓库，构建命令 `node build.mjs`，输出目录 `dist`，生产分支 `main`（`.node-version` 已固定 Node 22）；也可以在本地 `npx wrangler pages deploy dist --project-name=<项目名>` 直接上传。
- **本地/其他任意静态托管**：把 `dist/` 整个目录上传即可，`index.html` 与 `assets/` 必须同目录。
- 绑定自有域名后，建议 `npm run build -- --url=https://your-domain.com` 再发布一次，让 canonical 与分享链接使用正式地址。

### 缓存策略

构建会自动生成 `dist/_headers`（Cloudflare Pages 读取），原则是「HTML 回源校验、静态资源长缓存」：

- `/`、`/index.html`：`max-age=0, must-revalidate` —— 内容一改立刻生效；
- `/assets/*`（图片、封面）：`max-age=31536000, immutable` —— 文件名不变就永远命中边缘缓存，首字节稳定；
- 同时附带 `X-Content-Type-Options`、`Referrer-Policy`、`X-Frame-Options`、`Permissions-Policy`、`COOP` 等基础安全头。

## 许可

字体：Newsreader、Inter、Noto Serif SC 均为 SIL Open Font License 1.1。产品截图版权归各产品所有，仅用于本站作品展示。