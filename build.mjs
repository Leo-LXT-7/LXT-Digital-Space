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
const { site, nav, hero, work, projects, services, process: processSection, about, contact, footer } = data;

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
    const facts = [
      ['Problem', p.problem],
      ['Built', p.built],
      ['My role', p.role]
    ]
      .map(([k, v]) => `<div class="work-fact"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('\n              ');
    const linkLine = isLink
      ? `<span class="work-card-link">${p.linkLabel}<span class="arrow" aria-hidden="true">↗</span></span>`
      : `<span class="work-card-link is-muted">${p.linkLabel}</span>`;
    const body = `<div class="work-card-media">
            ${media}
          </div>
          <div class="work-card-body">
            <div class="work-card-meta">
              <span class="work-card-idx">${p.index}</span>
              <span class="work-card-state ${isLink ? 'is-live' : 'is-research'}">${p.statusLabel}</span>
            </div>
            <h3 class="work-card-title">${p.title}</h3>
            <p class="work-card-cat">${p.category}</p>
            <p class="work-card-desc">${p.summary}</p>
            <dl class="work-facts">
              ${facts}
            </dl>
            ${linkLine}
          </div>`;
    const open = isLink
      ? `<a class="work-card" id="project-${p.id}" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.title} (new tab)">`
      : `<div class="work-card is-static" id="project-${p.id}">`;
    const close = isLink ? '</a>' : '</div>';
    return `        ${open}
          ${body}
        ${close}`;
  })
  .join('\n');

const servicesHtml = services.items
  .map(
    (s) => `        <li class="service">
          <span class="service-num">${s.num}</span>
          <h3 class="service-title">${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
        </li>`
  )
  .join('\n');

const processHtml = processSection.steps
  .map(
    (s) => `          <li class="process-step">
            <span class="process-num">${s.num}</span>
            <h4 class="process-step-title">${s.title}</h4>
            <p class="process-step-desc">${s.desc}</p>
          </li>`
  )
  .join('\n');

const aboutParagraphs = about.paragraphs.map((p) => `          <p>${p}</p>`).join('\n');
const aboutPillars = about.pillars
  .map(
    (p) => `            <li class="about-pillar"><span class="about-pillar-label">${p.label}</span><span class="about-pillar-text">${p.text}</span></li>`
  )
  .join('\n');
const aboutClosing = about.closing.map((p) => `          <p>${p}</p>`).join('\n');

const nowItems = about.now.items
  .map((t) => `              <li>${t}</li>`)
  .join('\n');

const contactParagraphs = contact.paragraphs.map((p) => `          <p class="contact-copy">${p}</p>`).join('\n');

const contactCtas = (() => {
  const parts = [];
  if (contact.email && contact.email.value) {
    const q = `subject=${encodeURIComponent(contact.email.subject)}&body=${encodeURIComponent(
      contact.email.body.join('\n\n')
    )}`;
    parts.push(
      `          <a class="btn" href="mailto:${contact.email.value}?${q}">${contact.email.label}<span class="arrow" aria-hidden="true">→</span></a>`
    );
  }
  if (contact.x && contact.x.href && contact.x.value) {
    parts.push(
      `          <a class="channel-x" href="${contact.x.href}" target="_blank" rel="noopener noreferrer">${contact.x.label}<span class="arrow" aria-hidden="true">↗</span></a>`
    );
  }
  return `        <div class="contact-actions">\n${parts.join('\n')}\n        </div>`;
})();

const openForHtml = contact.openFor.map((o) => `            <li>${o}</li>`).join('\n');

const urlTags = siteUrl
  ? `<link rel="canonical" href="${siteUrl}/">
<meta property="og:url" content="${siteUrl}/">`
  : '';

const ogImage = site.ogImage.startsWith('http') ? site.ogImage : siteUrl ? `${siteUrl}/${site.ogImage}` : site.ogImage;

const emailChannel = contact.email && contact.email.value ? contact.email : null;

const jsonld = JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.shortName,
    alternateName: site.name,
    jobTitle: 'Independent AI Builder · Product Creator',
    description: site.description,
    ...(emailChannel ? { email: 'mailto:' + emailChannel.value } : {}),
    ...(siteUrl ? { url: siteUrl + '/' } : {}),
    ...(contact.x && contact.x.href ? { sameAs: [contact.x.href] } : {}),
    knowsAbout: ['Websites', 'MVP Prototyping', 'AI Applications', 'Data Visualization', 'Knowledge Systems'],
    workExample: projects.map((p) => ({
      '@type': 'WebSite',
      name: p.title,
      description: p.summary,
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
  OG_LOCALE: site.ogLocale,
  TITLE: site.title,
  DESCRIPTION: site.description,
  KEYWORDS: site.keywords,
  THEME_COLOR: site.themeColor,
  SITE_NAME: site.name,
  SHORT_NAME: site.shortName,
  OG_TITLE: `${site.name} | AI Builder & Product Creator`,
  OG_IMAGE: ogImage,
  URL_TAGS: urlTags,
  JSONLD: jsonld,
  NAV_LINKS: navLinks,
  HERO_EYEBROW: hero.eyebrow,
  HERO_TITLE: heroTitle,
  HERO_LEDE: hero.lede,
  HERO_CTA_HREF: hero.primaryCta.href,
  HERO_CTA_LABEL: hero.primaryCta.label,
  HERO_CTA2_HREF: hero.secondaryCta.href,
  HERO_CTA2_LABEL: hero.secondaryCta.label,
  HERO_AVAILABILITY: hero.availability,
  HERO_META: heroMeta,
  HERO_PHOTO: hero.photo.image,
  HERO_PHOTO_ALT: hero.photo.alt,
  FIG_LEFT: hero.figureCaption.left,
  FIG_RIGHT: hero.figureCaption.right,
  FIG_MARK: fs.readFileSync(R('src/art/lxt-wordmark.svg'), 'utf8').trim(),
  WORK_NUM: work.num,
  WORK_EYEBROW: work.eyebrow,
  WORK_TITLE: work.title,
  WORK_INTRO: work.intro,
  PROJECTS_HTML: projectsHtml,
  SERVICES_NUM: services.num,
  SERVICES_EYEBROW: services.eyebrow,
  SERVICES_TITLE: services.title,
  SERVICES_INTRO: services.intro,
  SERVICES_HTML: servicesHtml,
  SERVICES_CTA_LABEL: services.cta.label,
  SERVICES_CTA_HREF: services.cta.href,
  PROCESS_EYEBROW: processSection.eyebrow,
  PROCESS_TITLE: processSection.title,
  PROCESS_HTML: processHtml,
  ABOUT_NUM: about.num,
  ABOUT_EYEBROW: about.eyebrow,
  ABOUT_TITLE: about.title,
  ABOUT_PARAGRAPHS: aboutParagraphs,
  ABOUT_PILLARS: aboutPillars,
  ABOUT_CLOSING: aboutClosing,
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
  CONTACT_TITLE: contact.title,
  CONTACT_PARAGRAPHS: contactParagraphs,
  CONTACT_CTAS: contactCtas,
  CONTACT_OPEN: openForHtml,
  FOOTER_TAGLINE: footer.tagline,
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
console.log('projects:', projects.length, '| email set:', !!emailChannel, '| x set:', !!(contact.x && contact.x.href), '| siteUrl:', siteUrl || '(none)');