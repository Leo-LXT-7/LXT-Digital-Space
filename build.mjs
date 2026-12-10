/**
 * LXT Digital Space — 静态构建
 * 把 src/data.js + src/template.html + src/styles.css + src/main.js
 * 合成一个自包含的 dist/index.html（字体以 base64 内联，图片走 assets/）。
 *
 * 用法：
 *   npm run build
 *   npm run build -- --url=https://your-domain.com     # 注入 canonical / og:url
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const R = (...p) => path.join(root, ...p);

// 生产默认域名：Cloudflare Pages 构建时不带参数也能拿到绝对 canonical / og:image
const DEFAULT_SITE_URL = 'https://lxt-digital-space.pages.dev';
const urlArg = process.argv.find((a) => a.startsWith('--url='));
const siteUrl = (urlArg ? urlArg.slice(6) : (process.env.SITE_URL || DEFAULT_SITE_URL)).replace(/\/+$/, '');

const data = await import(pathToUrl(R('src/data.js')));
const { site, nav, hero, projectsSection, projects, practice, about, contact, footer } = data;

function pathToUrl(p) { return 'file:///' + p.replace(/\\/g, '/').replace(/^\//, ''); }

/* ---------------- fragments ---------------- */
const navLinks = nav
  .map((n, i) => `      <a href="${n.href}"${i === 0 ? ' class="is-active" aria-current="true"' : ''}>${n.label}</a>`)
  .join('\n');

const heroTitle = hero.titleLines.map((l) => `        <span class="line">${l}</span>`).join('\n');
const heroMeta = hero.meta.map((m) => `<span>${m}</span>`).join('');

const projectsHtml = projects
  .map((p) => {
    const isLink = p.status === 'live' && p.liveUrl;
    const small = p.coverImage.replace(/\.jpg$/, '-1600.jpg');
    const srcset = fs.existsSync(R(small))
      ? ` srcset="${small} 1600w, ${p.coverImage} 3200w" sizes="(max-width: 860px) 88vw, 30vw"`
      : '';
    const media = `<img src="${p.coverImage}"${srcset} alt="${p.coverAlt}" width="1600" height="1000" loading="lazy" decoding="async">`;
    const body = `<div class="work-card-media">
            ${media}
          </div>
          <div class="work-card-body">
            <div class="work-card-meta">
              <span class="work-card-idx">${p.index}</span>
              <span class="work-card-state${isLink ? '' : ' is-building'}">${p.statusLabel}</span>
            </div>
            <h3 class="work-card-title">${p.title}</h3>
            <p class="work-card-sub">${p.subtitle}</p>
            <p class="work-card-desc">${p.summary}</p>
          </div>`;
    const open = isLink
      ? `<a class="work-card" id="project-${p.id}" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${p.title}（新窗口）">`
      : `<div class="work-card is-static" id="project-${p.id}">`;
    const close = isLink ? '</a>' : '</div>';
    return `        ${open}
          ${body}
        ${close}`;
  })
  .join('\n');

const practiceHtml = practice.items
  .map(
    (c) => `        <li class="capability">
          <span class="capability-num">${c.num}</span>
          <h3 class="capability-title">${c.title}<span class="capability-cn">${c.cn}</span></h3>
          <p class="capability-desc">${c.desc}</p>
        </li>`
  )
  .join('\n');

const aboutParagraphs = about.paragraphs.map((p) => `          <p>${p}</p>`).join('\n');



const configured = contact.channels.filter((c) => c.value);
const channelsHtml = configured.length
  ? `<div class="contact-channels">\n${configured
      .map((c) => {
        if (c.href) {
          return `            <a class="channel" href="${c.href}" target="_blank" rel="noopener noreferrer"><span class="channel-label">${c.label}</span><span class="channel-value">${c.value}</span><span class="channel-copy" aria-hidden="true">↗</span></a>`;
        }
        return `            <button class="channel" type="button" data-copy="${c.value}" aria-label="复制${c.label}：${c.value}"><span class="channel-label">${c.label}</span><span class="channel-value">${c.value}</span><span class="channel-copy">复制</span></button>`;
      })
      .join('\n')}\n        </div>`
  : `        <div class="contact-pending">
          <span class="contact-pending-label">Channels · 联系方式</span>
          <p>${contact.pendingNote}</p>
        </div>`;

const openForHtml = contact.openFor.map((o) => `            <li>${o}</li>`).join('\n');

const nowItems = about.now.items
  .map((t) => `              <li>${t}</li>`)
  .join('\n');

const urlTags = siteUrl
  ? `<link rel="canonical" href="${siteUrl}/">
<meta property="og:url" content="${siteUrl}/">`
  : '';

const ogImage = site.ogImage.startsWith('http') ? site.ogImage : siteUrl ? `${siteUrl}/${site.ogImage}` : site.ogImage;

const emailChannel = contact.channels.find((c) => c.key === 'email' && c.value);

const jsonld = JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.shortName,
    alternateName: site.name,
    jobTitle: 'Independent AI Builder',
    description: site.description,
    ...(emailChannel ? { email: 'mailto:' + emailChannel.value } : {}),
    ...(siteUrl ? { url: siteUrl + '/' } : {}),
    knowsAbout: ['AI Applications', 'Digital Products', 'Data & Visualization', 'Knowledge Systems'],
    workExample: projects.map((p) => ({
      '@type': 'WebSite',
      name: p.title,
      description: p.subtitle,
      ...(p.liveUrl ? { url: p.liveUrl } : {}),
      creativeWorkStatus: p.status === 'live' ? 'Published' : 'In development'
    }))
  },
  null,
  0
);

/* ---------------- fonts ---------------- */
const fontDefs = [
  { file: 'newsreader-300.woff2', family: 'Newsreader', style: 'normal', weight: 300 },
  { file: 'newsreader-400.woff2', family: 'Newsreader', style: 'normal', weight: 400 },
  { file: 'newsreader-400-italic.woff2', family: 'Newsreader', style: 'italic', weight: 400 },
  { file: 'inter-400.woff2', family: 'Inter', style: 'normal', weight: 400 },
  { file: 'inter-500.woff2', family: 'Inter', style: 'normal', weight: 500 },
  { file: 'noto-serif-sc-400.woff2', family: 'Noto Serif SC', style: 'normal', weight: 400 }
];

let fontCss = '';
let fontBytes = 0;
for (const f of fontDefs) {
  const p = R('assets/fonts', f.file);
  if (!fs.existsSync(p)) { console.warn('! missing font', f.file); continue; }
  const buf = fs.readFileSync(p);
  fontBytes += buf.length;
  fontCss += `@font-face{font-family:'${f.family}';font-style:${f.style};font-weight:${f.weight};font-display:swap;src:url(data:font/woff2;base64,${buf.toString('base64')}) format('woff2')}\n`;
}

/* ---------------- assemble ---------------- */
const template = fs.readFileSync(R('src/template.html'), 'utf8');
const css = fs.readFileSync(R('src/styles.css'), 'utf8');
const js = fs.readFileSync(R('src/main.js'), 'utf8');

const tokens = {
  LANG: site.lang,
  TITLE: site.title,
  DESCRIPTION: site.description,
  KEYWORDS: site.keywords,
  THEME_COLOR: site.themeColor,
  SITE_NAME: site.name,
  SHORT_NAME: site.shortName,
  OG_TITLE: `${site.name} — Independent AI Builder`,
  OG_IMAGE: ogImage,
  URL_TAGS: urlTags,
  JSONLD: jsonld,
  NAV_LINKS: navLinks,
  HERO_EYEBROW: hero.eyebrow,
  HERO_EYEBROW_CN: hero.eyebrowCn,
  HERO_TITLE: heroTitle,
  HERO_CN_HEADLINE: hero.cnHeadline,
  HERO_LEDE: hero.lede,
  HERO_CTA_HREF: hero.primaryCta.href,
  HERO_CTA_LABEL: hero.primaryCta.label,
  HERO_CTA2_HREF: hero.secondaryCta.href,
  HERO_CTA2_LABEL: hero.secondaryCta.label,
  HERO_META: heroMeta,
  HERO_PHOTO: hero.photo.image,
  HERO_PHOTO_ALT: hero.photo.alt,
  FIG_LEFT: hero.figureCaption.left,
  FIG_RIGHT: hero.figureCaption.right,
  FIG_MARK: fs.readFileSync(R('src/art/lxt-wordmark.svg'), 'utf8').trim(),
  PROJECTS_NUM: projectsSection.num,
  PROJECTS_EYEBROW: projectsSection.eyebrow,
  PROJECTS_EYEBROW_CN: projectsSection.eyebrowCn,
  PROJECTS_TITLE: projectsSection.title,
  PROJECTS_INTRO: projectsSection.intro,
  PROJECTS_HTML: projectsHtml,
  PRACTICE_NUM: practice.num,
  PRACTICE_EYEBROW: practice.eyebrow,
  PRACTICE_EYEBROW_CN: practice.eyebrowCn,
  PRACTICE_TITLE: practice.title,
  PRACTICE_LEDE: practice.lede,
  PRACTICE_HTML: practiceHtml,
  PRACTICE_NOTE: practice.note,
  PRACTICE_CTA_HREF: practice.cta.href,
  PRACTICE_CTA_LABEL: practice.cta.label,
  ABOUT_NUM: about.num,
  ABOUT_EYEBROW: about.eyebrow,
  ABOUT_EYEBROW_CN: about.eyebrowCn,
  ABOUT_TITLE: about.title,
  ABOUT_PARAGRAPHS: aboutParagraphs,
  NOW_LABEL: about.now.label,
  NOW_DATE: about.now.date,
  NOW_ITEMS: nowItems,
  ABOUT_IMAGE: about.figure.image,
  ABOUT_IMAGE_ALT: about.figure.alt,
  ABOUT_FIG_LEFT: about.figure.left,
  ABOUT_FIG_RIGHT: about.figure.right,
  ABOUT_DOOR_HREF: about.door.href,
  ABOUT_DOOR_LABEL: about.door.label,
  ABOUT_DOOR_ARIA: about.door.aria,
  ABOUT_QUOTE: about.quote,
  ABOUT_QUOTE_CN: about.quoteCn,
  ABOUT_SIGNATURE: about.signature,
  CONTACT_NUM: contact.num,
  CONTACT_EYEBROW: contact.eyebrow,
  CONTACT_EYEBROW_CN: contact.eyebrowCn,
  CONTACT_TITLE: contact.title,
  CONTACT_CN: contact.cn,
  CONTACT_CHANNELS: channelsHtml,
  CONTACT_OPEN: openForHtml,
  FOOTER_NOTE: footer.note,
  YEAR: site.year,
  STYLE: fontCss + '\n' + css,
  SCRIPT: js
};

let html = template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, key) => (key in tokens ? tokens[key] : m));

const leftover = html.match(/\{\{[A-Z0-9_]+\}\}/g);
if (leftover) console.warn('! unresolved tokens:', leftover.join(', '));

/* ---------------- 资源指纹 ----------------
 * /assets/* 是 immutable 长缓存，文件名不变会导致换图后浏览器仍用旧图。
 * 这里给每张资源加 ?v=<内容哈希>，内容一变 URL 就变，缓存自然失效。
 */
const fingerprint = new Map();
for (const entry of fs.readdirSync(R('assets'), { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const hash = crypto.createHash('sha1').update(fs.readFileSync(R('assets', entry.name))).digest('hex').slice(0, 8);
  fingerprint.set(entry.name, `${entry.name}?v=${hash}`);
}
const fpRe = /assets\/([\w.\-]+\.(?:jpg|jpeg|png|svg|webp|ico|woff2?|mp4|js))(?!\?)/g;
html = html.replace(fpRe, (m, name) => (fingerprint.has(name) ? `assets/${fingerprint.get(name)}` : m));

/* ---------------- write ---------------- */
fs.mkdirSync(R('dist'), { recursive: true });
fs.writeFileSync(R('dist/index.html'), html, 'utf8');

// copy assets (fonts stay inline only)
fs.mkdirSync(R('dist/assets'), { recursive: true });
for (const entry of fs.readdirSync(R('assets'), { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  fs.copyFileSync(R('assets', entry.name), R('dist/assets', entry.name));
}

/* ---------------- 生活子页 dist/life.html ----------------
 * 独立的 Three.js 云上空间。与首页不同：不内联字体、不内联脚本，
 * three 与媒体都走 assets/（同样吃内容指纹），页面本身每次回源校验。
 */
const lifeTemplate = fs.readFileSync(R('src/life/life.html'), 'utf8');
let lifeHtml = lifeTemplate.replace(fpRe, (m, name) => (fingerprint.has(name) ? `assets/${fingerprint.get(name)}` : m));

const lifeLeftover = lifeHtml.match(/\{\{[A-Z0-9_]+\}\}/g);
if (lifeLeftover) console.warn('! unresolved tokens (life):', lifeLeftover.join(', '));

const lifeMissing = [...lifeHtml.matchAll(/assets\/([\w.\-]+\.(?:jpg|jpeg|png|svg|webp|ico|woff2?|mp4|js))/g)]
  .map((m) => m[1])
  .filter((n, i, a) => a.indexOf(n) === i)
  .filter((n) => !fs.existsSync(R('assets', n)));
if (lifeMissing.length) console.warn('! missing life assets:', lifeMissing.join(', '));

fs.writeFileSync(R('dist/life.html'), lifeHtml, 'utf8');

const kb = (n) => (n / 1024).toFixed(0) + ' KB';

/* ---------------- Cloudflare Pages：缓存与安全头 ---------------- */
// HTML 每次回源校验，静态资源（图片/字体）长缓存，避免首屏 TTFB 抖动
const headers = `# 由 build.mjs 生成；Cloudflare Pages 读取 \`_headers\`
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  Cross-Origin-Opener-Policy: same-origin

/
  Cache-Control: public, max-age=0, must-revalidate

/index.html
  Cache-Control: public, max-age=0, must-revalidate

/life
  Cache-Control: public, max-age=0, must-revalidate

/life.html
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;
fs.writeFileSync(R('dist/_headers'), headers, 'utf8');
console.log('built dist/index.html  ' + kb(Buffer.byteLength(html)) + '  (fonts ' + kb(fontBytes) + ' raw)');
console.log('built dist/life.html   ' + kb(Buffer.byteLength(lifeHtml)));
console.log('projects:', projects.length, '| channels configured:', configured.length, '| siteUrl:', siteUrl || '(none)');