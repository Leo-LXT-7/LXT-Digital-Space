# AGENTS.md — 项目契约（AI 执行规则）

本文件是本仓库的最高优先级规则，任何与本文件冲突的临时口头指令，先向用户确认再执行。
面向人类读者的介绍见 `README.md`，视觉依据见 `DESIGN.md`，需求源见 `LXT_Digital_Space_V1.0_PRD.md`。

## 1. 项目事实

- 静态个人作品集，两个页面，构建产物：`dist/index.html`（首页，零运行时依赖、自包含）+ `dist/life.html`（LIFE 云上空间，Three.js 子页）。
- 本地根目录：`D:\LXT Digital Space`；分支 `main`；远端 `git@github.com:Leo-LXT-7/LXT-Digital-Space.git`。
- 线上：Cloudflare Pages 直连 Git 自动构建，地址见 `build.mjs` 的 `DEFAULT_SITE_URL`。
- 唯一内容源：`src/data.js`。页面结构不在其中定义。

## 2. 技术栈红线

- 只用 Node 22 原生 ESM（`build.mjs`）。**禁止** `npm install` 引入任何运行时或构建依赖：不加 React/Vue/Vite/Astro/Tailwind/PostCSS/打包器/压缩器。
- 前端只有原生 HTML/CSS/JS。禁止第三方 CDN、禁止外链字体、禁止统计脚本（未获用户提供前）。
- 唯一允许的运行时库是 `assets/three.module.min.js`（Three.js r160，MIT），且只允许 `dist/life.html` 引用；首页不得加载它。升级版本需用户同意并同步更新本节。
- 构建链路上只允许 `node build.mjs`。Python 仅限 `tools/` 下的离线辅助（fonttools 子集化、Pillow 缩图），不得进入构建或部署流程。
- 字体必须以 base64 内联进 HTML，不得改为 `@import` 或 `<link rel="stylesheet">` 外部加载。`dist/life.html` 不内联字体，统一走系统字体栈。

## 3. 目录与修改边界

| 要做什么 | 只改这里 |
| --- | --- |
| 改文案、项目、联系方式 | `src/data.js` |
| 改 DOM 结构、新增占位 | `src/template.html` + `build.mjs` 的 token 表 |
| 改视觉样式 | `src/styles.css` |
| 改交互 | `src/main.js` |
| 改构建、SEO、缓存头 | `build.mjs` |
| 改 LIFE 子页（结构、样式、交互、场景） | `src/life/life.html`（单文件，样式与脚本内联） |

- 在模板里新增 `{{TOKEN}}`，**必须**同时在 `build.mjs` 的 `tokens` 表注册；否则构建会输出 `! unresolved tokens` 警告并渲染出裸占位符。该警告视为构建失败。
- **禁止手改 `dist/` 下任何文件**。`dist/index.html`、`dist/life.html`、`dist/_headers`、`dist/assets/*` 全部由构建生成。
- **禁止修改 `assets/fonts-src/`**（OFL 原始字体，重新子集化时要用）；只改 `assets/fonts/` 下的产物，且必须通过 `python tools/subset_fonts.py` 生成。
- `src/art/lxt-wordmark.svg` 是定稿字标（Bodoni Moda 曲线），非用户明确要求不得替换或调整字距。
- 新增图片必须先放进 `assets/` 顶层（不建子目录，构建只扫顶层），再在 `src/data.js` 或 `src/life/life.html` 中引用。只放文件不引用，等于既不上线也不参与指纹。

## 4. 构建与校验命令

每轮改动交付前必须执行，全部通过才算完成：

```powershell
Set-Location -LiteralPath "D:\LXT Digital Space"
node build.mjs
```

判据：

- 输出无 `! unresolved tokens`、无 `! missing font`、无 `! missing life assets`；
- 打印的 `dist/index.html` 体积不超过 280 KB（当前基线约 254 KB，其中内联字体 154 KB）；`dist/life.html` 约 25 KB，不计入上限；
- `dist/index.html` 与 `dist/life.html` 中同一资源只出现一种 `?v=<hash>` 值，且 hash 与 `assets/` 内文件当前内容一致。

按改动类型追加：

```powershell
python tools/subset_fonts.py   # 任何新增或修改的中文文案之后
python tools/build_images.py   # 新增 3200×2000 封面之后，生成 -1600 变体
npm run preview                # 本地预览 http://localhost:4321
```

## 5. 视觉契约（不得擅自变更）

- 色彩只允许 `:root` 中已有 token：`--paper #FAFAF7`、`--paper-2 #F3F2EC`、`--paper-3 #EDEBE3`、`--ink #171614`、`--ink-soft #3B3934`、`--ink-2 #6F6C64`、`--line #E2E0D8`、`--line-strong #CFCCC1`、`--accent #31594D`、`--accent-ink #24443B`。新增颜色需用户批准。
- 禁止渐变光效、发光、粒子、机器人插画、霓虹科技感。单视口内 accent 面积不超过 3%。
- 字体三角色固定：标题 Newsreader（300/400/400 italic）、UI 与正文 Inter 400、中文标题 Noto Serif SC 400。
- 容器 `max-width: 1240px` + `gutter: clamp(20px, 5vw, 64px)`；区块节奏 `padding: clamp(64px, 9vw, 128px) 0`，每段以 1px `--line` 通栏线开始。
- 断点固定四档：`1080 / 860 / 560 / 400`。新增断点必须说明理由并覆盖测试。
- 首页人像卡片规格固定：桌面 `max-width: 268px`、≤860 为 `232px`、≤560 为 `208px`；多层纸边阴影 + 1px 内框线 + hover 轻抬 4px（`prefers-reduced-motion` 下取消）。
- 动效只用于进入淡入与图片微缩放，必须保留 `prefers-reduced-motion: reduce` 分支。
- `backdrop-filter` 不得出现在移动端 header 上（会成为 `position: fixed` 子元素的包含块，压塌全屏菜单）。
- 正文与次级文字对比度不低于 4.5:1；`#6F6C64` on `#FAFAF7` 是下限。

## 6. 缓存与部署契约

- `dist/_headers` 由 `build.mjs` 生成，禁止手写或手改。策略固定为：`/`、`/index.html`、`/life`、`/life.html` → `max-age=0, must-revalidate`；`/assets/*` → `max-age=31536000, immutable`；附 5 个安全头。
- 因为资源是 `immutable` 一年，**内容哈希指纹不可移除**：`build.mjs` 会给每张 asset 追加 `?v=<sha1 前 8 位>`。改动资源后必须重新 build，让 hash 变化，否则访客永远看到旧图。
- 域名唯一真源是 `build.mjs` 的 `DEFAULT_SITE_URL`。绑自有域名时只改这一处，`canonical` / `og:url` / `og:image` / JSON-LD 会自动跟随。
- 部署流程：`build` → commit → push 到 `main` → Cloudflare Pages 自动构建，约 45–50 秒后生效。禁止用 wrangler 手动上传覆盖 Git 构建。

## 7. Git 规范

- 提交作者统一 `LXT <1317365184@qq.com>`（`git -c user.name=... -c user.email=...`）。
- 提交信息使用英文、动词开头、单行不超过 72 字符，说明「为什么」而不是「改了什么」。
- `dist/` 是版本控制内的产物：**push 前必须 build 过**，禁止提交与源码不一致的构建结果。改完源码忘记 build 是本项目最常踩的坑。
- 推送需显式指定密钥：

```powershell
$env:GIT_SSH_COMMAND='ssh -i C:/Users/L/.ssh/github_lxt_ed25519 -o IdentitiesOnly=yes -o BatchMode=yes'
git push
```

- 禁止 `git push --force`、禁止改写历史、禁止删除 `main` 以外的遗留分支，除非用户明确要求。

## 8. 内容真实性（硬约束）

- 不虚构产品界面、用户量、客户、成绩、奖项、时间线。
- 没有 `liveUrl` 的项目必须 `status: 'building'`，且不渲染任何访问链接。
- 联系渠道 `value` 为空时不渲染按钮；禁止填入未经用户确认的账号、邮箱、微信号。
- 项目封面只能是真实产品截图，或同比例（16:10）自制封面且明确标注 `In Development`。
- 中文文案不使用波浪号、感叹号堆叠；中英混排用空格分隔，标点使用中文全角。

## 9. 命名规范

- 资源文件 kebab-case：`thinking-lab-cover.jpg`、`life-river.jpg`。响应式变体后缀 `-1600`：`thinking-lab-cover-1600.jpg`。LIFE 子页的媒体用 `life-*` 前缀：`life-family.jpg`、`life-alice.mp4`。
- 项目封面固定 3200×2000（16:10），变体 1600×1000；分享图 1200×630；人像保持原始长宽比，不裁切变形。
- `src/data.js` 中的 `id` 决定锚点 `#project-<id>`，必须与 `title` 语义一致、全小写短横线。
- CSS 采用 block / block-element / `is-` 状态三段式：`.hero-figure`、`.hero-photo`、`.project-status.is-building`。
- 图注格式 `FIG. 0x` 大写；区块编号 `01`–`04` 两位数字。

## 11. LIFE 子页（`dist/life.html`）

- 源文件只有 `src/life/life.html`（结构、样式、脚本内联在一个文件里）；`build.mjs` 只对它做资源指纹替换，不拼接首页 CSS、不内联字体。
- 它自带一套独立视觉语言：冷灰蓝天 `#eef2f7`、墨 `#1e2833`、纸白卡片，语义是「门后的另一次元」。不得把首页的纸色/深绿套进来，也不得把这套蓝带回首页。
- 媒体固定为 `assets/life-*.jpg` / `assets/life-*.mp4`（11 图 + 2 视频），改图同名覆盖后必须重新 build。卡片图按 464×420 裁切（纹理图框比例），环上共 11 张卡（9 图 + 2 视频），`az` 按 360/张数 均分，否则会叠卡；不要再加纯渐变的文字卡，环上只放有真实照片的卡。
- Three.js 只允许 `assets/three.module.min.js`（r160，MIT）。必须保留 `#fallback`（无 WebGL 降级）与 `#veil` 开场遮罩。
- 视频必须保持 `preload="none"`、点击后才加载；不得改为自动预载或自动播放。
- 页面唯一入口是首页 About 区的门：`src/data.js` 的 `about.door.href = 'life.html'`。改入口只改这里。

## 12. 验收标准

改完任何一处，逐项自查：

- 视口 1440 / 1080 / 860 / 390 / 320 五档全部无横向溢出（`document.documentElement.scrollWidth === window.innerWidth`）。
- 320px 下章节眉标不超过两行；所有可点击元素命中区高度 ≥ 44px。
- 控制台 0 错误、图片 0 broken、无 404 资源。
- 所有 `<img>` 有描述性 `alt`；`width`/`height` 与实际像素一致（避免布局抖动）。
- 键盘可达：Tab 顺序合理、`focus-visible` 可见、Esc 可关菜单。
- LIFE 子页单独自查：1440 / 390 两档 canvas 存在且无横向溢出、控制台 0 错误、`#fallback` 不出现、顶栏「← 返回主站」可用。
- 线上验证（push 后等待约 50 秒）：

```powershell
Invoke-WebRequest https://lxt-digital-space.pages.dev/ -UseBasicParsing
curl.exe -sSI https://lxt-digital-space.pages.dev/assets/<file>.jpg
```

确认页面引用的 `?v=` 与新构建一致、该 URL 返回 200 且字节数与本地文件相同。

## 13. 已知坑（踩过的，别再踩）

- 换图后页面不更新：`immutable` 长缓存 + 文件名不变导致。靠指纹解决，不要靠让用户清缓存。
- 移动端全屏菜单高度塌成 0：header 上的 `backdrop-filter` 造成包含块。移动端必须实色背景。
- 改了 `src/data.js` 的中文却没跑 `subset_fonts.py`：新字回退系统宋体，字形与设计稿不一致。
- 本机 `bash` 不可用，只能用 PowerShell；路径带空格，命令一律 `Set-Location -LiteralPath "D:\LXT Digital Space"` 起头。
- `ssh-keygen` 交互式提示在 PowerShell 下可能挂起；需要无口令密钥时用 Node `spawnSync` 以 argv 数组传参。
- Cloudflare 构建不带 `--url` 参数，务必依赖 `DEFAULT_SITE_URL` 兜底，不要写相对 `og:image`（会 404）。
- `assets/` 只扫顶层、不递归：把字体或媒体放进子目录会被构建静默跳过（页面 404 但 build 不报错）。LIFE 页加了 `! missing life assets` 检查兜住这条。
- 仓库体积现在是 5 MB 量级（three 670 KB + 生活页媒体 2.6 MB），clone 变慢是正常的；不要为此删视频或引 CDN。