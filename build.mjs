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

import {en, zh as chinese, mail, pawGallery, albumLabels} from './src/data.js'
const site = siteUrl + '/'
const read = name => fs.readFileSync(R(name), 'utf8')
const template = read('src/template.html')
const script = read('src/main.js')
const style = read('src/styles.css').replace(/url\(fonts\/([\w.-]+)\)/g, (_,name) => {
  const font = fs.readFileSync(R('assets/fonts',name))
  return 'url(data:font/woff2;base64,' + font.toString('base64') + ')'
})

const ids={paw:'project-pawverse',lab:'project-the-thinking-lab',du:'project-duzheng',lib:'project-private-library',football:'project-football-edge'}
const paths={
  ne:'M5 19 19 5 M5.5 5H19v13.5',
  down:'M12 3v18m-7-7 7 7 7-7',right:'M3 12h18m-7-7 7 7-7 7',
  up:'M12 21V3m-7 7 7-7 7 7',left:'M21 12H3m7-7-7 7 7 7',x:'M5 5l14 14M5 19 19 5',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h18M3 12h18M3 19h18',menu:'M2 8h20M2 16h20',
  copy:'M9 9h12v12H9zM15 6V3H3v12h3',check:'M4 12l5 5L20 6',
  plus:'M3 12h18M12 3v18',star:'M12 0v24M0 12h24M6 1.6l12 20.8M1.6 6l20.8 12M6 22.4 18 1.6M1.6 18 22.4 6'
}
const icon=name=>`<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='star'?2.6:1.6}" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const external=(href,body,cls='textlink')=>`<a class="${cls}" href="${href}" rel="noopener noreferrer" target="_blank">${body} ${icon('ne')}</a>`
const mark=`<a class="mark" href="#top" aria-label="LXT Digital Space"><b>LXT<span>.</span></b><span>Digital Space</span></a>`
const int=(i)=>String(i+1).padStart(2,'0')

function render(c){
 const zh=c.lang!=='en', lang=zh?'zh':'en', base=zh?'../':'./', l=c.labels
 const canon=site+(zh?'zh/':''), alt=zh?'../index.html':'./zh/index.html'
 const img=(name,description='',cls='',loading='lazy')=>`<img class="${cls}" src="${base}assets/${name}.webp" alt="${description}" loading="${loading}" decoding="async">`
 const album='life.html'
 const section=(key,inner,cls='')=>`<section id="${key}" class="block ${cls}" aria-labelledby="${key}-heading">${inner}</section>`
 const heading=(key,extra='')=>`<div class="section-heading"><h2 id="${key}-heading">${icon('star')}${c[key]}</h2>${extra}</div>`
 const details=(key,txt,cls='textlink')=>`<button class="${cls}" data-open="${key}" aria-haspopup="dialog" aria-controls="case-${key}" aria-label="${c[key].title} · ${txt}">${txt} ${icon('right')}</button>`
 const nav=Object.entries(c.nav).filter(([id])=>id!=='contact').map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')
 const languages=`<div class="languages" role="group" aria-label="${zh?'语言':'Language'}"><a lang="en" hreflang="en" ${zh?`href="${alt}" data-lang="en"`:'aria-current="page"'}>EN</a><span>/</span><a lang="zh-CN" hreflang="zh-CN" ${zh?'aria-current="page"':`href="${alt}" data-lang="zh"`}>中文</a></div>`
 const bar=`<header><div class="wrap bar">${mark}
 <nav id="primary-nav" aria-label="${zh?'主导航':'Main'}">${nav}<a class="mobile-contact" href="#contact">${c.nav.contact} ${icon('ne')}</a></nav>
 <div class="actions">${languages}<a class="top-contact" href="#contact">${c.nav.contact} ${icon('ne')}</a>
 <button class="menu" aria-label="${l.menu}" aria-expanded="false" aria-controls="primary-nav">${icon('menu')}${icon('x')}</button></div>
 </div></header>`
 const mast=`<section class="mast" aria-labelledby="intro">
 <picture class="land"><source media="(max-width: 700px)" srcset="${base}assets/li-river-sm.webp"><img src="${base}assets/li-river.webp" alt="" fetchpriority="high" width="1536" height="1024"></picture>
 <div class="wrap lead">
 <div class="eyebrow">${c.identity}</div>
 <h1 id="intro">${c.first}<br><em>${c.second}<span>${zh?'。':'.'}</span></em></h1>
 <p>${c.intro}</p>
 <div class="links"><a class="primary" href="#work">${c.primary} ${icon('down')}</a><a class="textlink" href="#contact">${c.secondary} ${icon('ne')}</a></div>
 </div>
 <div class="wrap audio-wrap">
 <button class="track" title="${l.sound}" aria-pressed="false" data-play="${l.music}" data-pause="${l.pause}"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span data-track>${l.music}</span><time>0:29</time></button>
 <audio preload="none" src="${base}assets/piano.m4a"></audio><a class="audio-backup" hidden href="${base}assets/piano.m4a">${l.download} ↗</a></div>
 </section>`
 const books=`<span class="books" aria-hidden="true">${['elon-musk','steve-jobs','charlie-munger'].map((person,i)=>`<span class="book">${img(person)}<span><small>THE MIND OF</small>${['ELON<br>MUSK','STEVE<br>JOBS','CHARLIE<br>MUNGER'][i]}</span></span>`).join('')}</span>`
 const art={lab:books,du:`<span class="policy">${img('duzheng',c.du.screen)}</span>`,lib:img('private-library',c.lib.screen),football:img('football',c.football.screen)}
 const status=(k)=>`<small class="state">${k==='football'?l.research:l.live}</small>`
 const card=(k,i)=>`<article id="${ids[k]}" class="entry ${k}">
 <button class="art" aria-label="${l.open} · ${c[k].title}" data-open="${k}" aria-haspopup="dialog">${art[k]}<span class="round">${icon('ne')}</span></button>
 <div class="entry-info"><div class="small-line"><span>${int(i)} &nbsp; / &nbsp; ${c[k].type}</span>${status(k)}</div>
 <h3>${c[k].title}</h3><p>${c[k].summary}</p>
 <div class="links">${k==='lib'
  ?`${external(c[k].link,c[k].cta||l.visit,'primary')}${details(k,c[k].detail||l.detail)}`
  :`${details(k,c[k].detail||(k==='football'?l.notes:l.detail))}${c[k].link?external(c[k].link,c[k].cta||l.visit):''}`}</div></div>
 </article>`
 const feature=`<article class="paw" id="project-pawverse" data-slide="0">
 <div class="slides" role="group" aria-label="${l.photos}">${img('pawverse-gift',c.paw.images[0],'','eager')}</div>
 <div class="paw-info"><div class="small-line"><span>01 &nbsp; / &nbsp; ${c.paw.tag}</span>${status('paw')}</div>
 <h3><img src="${base}assets/paw.svg" alt="">PawVerse</h3>
 <p>${c.paw.summary}</p><div class="links">${details('paw',l.detail,'primary')}${external(c.paw.link,l.visit)}</div></div>
 <div class="slide-controls" data-alts='${JSON.stringify(c.paw.images)}' data-slides='${JSON.stringify(pawGallery.map(name=>base+"assets/"+name))}'>
 <span aria-live="polite" aria-atomic="true"><b>01</b> / 03</span>
 <button data-step="-1" aria-label="${l.prev}">${icon('left')}</button><button data-step="1" aria-label="${l.next}">${icon('right')}</button>
 </div></article>`
 const index=c.order.map((k,i)=>`<li><button data-open="${k}" aria-haspopup="dialog"><small>${int(i)}</small><strong>${c[k].title}</strong><span>${c[k].type}</span>${status(k)} ${icon('ne')}</button></li>`).join('')
 const controls=`<div class="views"><button aria-pressed="true" data-view="gallery">${icon('grid')}${l.grid}</button><button aria-pressed="false" data-view="index">${icon('list')}${l.list}</button></div>`
 const work=section('work',`${heading('work',controls)}<div id="gallery">${feature}<div class="pair">${c.order.map((k,i)=>i?card(k,i):'').join('')}</div></div><ol id="index" hidden>${index}</ol>`)
 const modules={
 experiments:section('experiments',heading('experiments')+card('football',4)),
 about:section('about',`<div class="portrait">${img('portrait-main',c.portrait)}<small>${zh?'漓江 · 桂林':'Li River, Guilin'}</small></div>
 <div class="bio">${heading('about')}<div class="bio-text">${c.bio.map(p=>`<p>${p}</p>`).join('')}</div></div>
 <div class="philosophy"><span class="label">${c.philosophyLabel}</span>
 <p class="philosophy-main">${c.philosophy.map(line=>`<span>${line}</span>`).join('')}</p>
 ${c.philosophySub?`<p class="philosophy-sub">${c.philosophySub}</p>`:''}</div>
 <div class="exploring"><span class="label">${c.exploringLabel}</span>
 <ul>${c.exploring.map(({num,title,desc})=>`<li><small>${num}</small><div><h3>${title}</h3><p>${desc}</p></div></li>`).join('')}</ul></div>`),
 life:section('life',`${heading('life',`<a class="textlink" href="${album}">${c.album} ${icon('ne')}</a>`)}<p>${c.lifeCopy}</p>
 <a href="${album}" class="album" aria-label="${c.album}">${['life-guitar','life-river','life-cat'].map((file,i)=>img(file,c.photos[i])).join('')}<span class="round">${icon('ne')}</span></a>`),
 services:section('services',`<div>${heading('services')}<p>${c.how}</p><a href="#contact" class="textlink">${c.secondary} ${icon('ne')}</a></div>
 <div>${c.offerings.map(([t,s],i)=>`<details><summary><small>${int(i)}</small>${t}${icon('plus')}</summary><p>${s}</p></details>`).join('')}</div>`)
 }
 const footer=`<footer id="contact"><div class="wrap">
 <div class="location"><span>${c.ready}</span><span>${c.location} &nbsp; <time data-clock></time></span></div>
 <h2>${c.contact}<em>${zh?'。':'.'}</em></h2>
 <p>${c.invite}</p>
 <div class="channels"><div><a class="textlink" href="mailto:${mail}?subject=${encodeURIComponent(c.subject)}&amp;body=${encodeURIComponent(c.emailBody)}">${mail} ${icon('ne')}</a>
 <button aria-label="${l.copy}" title="${l.copy}" data-email="${mail}" data-copied="${l.copied}">${icon('copy')}${icon('check')}</button><span role="status"></span></div>
 ${zh?'':external('https://x.com/lxtbuilds',c.social)}</div>
 <div class="foot">${mark}<small>© 2026 LXT</small><a href="#top">${l.top} ${icon('up')}</a></div>
 </div></footer>`
 const modal=k=>{
 const item=c[k],paw=k==='paw'
 const shot=paw?'gift-'+lang:{football:'football',du:'screen-duzheng',lib:'screen-private-library'}[k]||'screen-thinking-lab'
 return `<dialog id="case-${k}" aria-labelledby="dialog-${k}"><div class="case-bar"><strong>${item.title}</strong>${status(k)}<button class="close" aria-label="${l.close}" autofocus>${icon('x')}</button></div>
 <div class="case-text"><div class="small-line">${item.type}</div><h2 id="dialog-${k}">${item.headline}</h2>
 <p>${item.story}</p>
 ${paw?`<div class="compare"><figure>${img('yunxi-everyday',item.before)}<figcaption>${item.before}</figcaption></figure><figure>${img('yunxi-christmas',item.after)}<figcaption>${item.after}</figcaption></figure></div>`:''}
 ${Array.isArray(item.process)?item.process.map(p=>`<p>${p}</p>`).join(''):`<p>${item.process}</p>`}<figure class="screen">${img(shot,item.screen)}<figcaption>${item.screen}</figcaption></figure>
 <h3>${l.role}</h3><p>${item.role}</p>
 <div class="links">${item.link?external(item.link,item.cta||l.visit,'primary'):''}${paw?external(item.link+'#gift',l.gift):''}</div>
 </div></dialog>`}
 const meta={'@context':'https://schema.org','@type':'ProfilePage',url:canon,inLanguage:c.lang,mainEntity:{'@type':'Person',name:'LXT',jobTitle:zh?'独立数字创造者':'Independent Creator',url:site,email:'mailto:'+mail,sameAs:['https://x.com/lxtbuilds']},hasPart:c.order.map(k=>({'@type':'WebSite',name:c[k].title,url:c[k].link,description:c[k].summary}))}
 const tokens = {
   LANG: c.lang,
   TITLE: c.title,
   DESCRIPTION: c.description,
   CANONICAL: canon,
   SITE_URL: site,
   OG_LOCALE: zh?'zh_CN':'en_US',
   EDITION: lang,
   ROOT: base,
   JSONLD: JSON.stringify(meta),
   SKIP: l.skip,
   NAV: bar,
   HERO: mast,
   WORK: work,
   SECTIONS: c.sections.map(k=>modules[k]).join(''),
   FOOTER: footer,
   CASES: [...c.order,'football'].map(modal).join(''),
   STYLE: style, SCRIPT: script
 }
 return template.replace(/\{\{([A-Z0-9_]+)\}\}/g, (token,key) => {
   if(!Object.hasOwn(tokens,key)) throw Error('Unresolved template token '+token)
   return tokens[key]
 }).replace(/^ +$/gm, '')
}

// Both modes use the original card metadata, including the two video posters.
function buildAlbum(){
 const source = read('src/life/life.html')
 for (const zh of [false,true]){
   let html = source.replaceAll('{{root}}',zh?'../':'./')
   if(!zh){
     html=html.replace('lang="zh-CN"','lang="en"')
     for (const [from,to] of Object.entries(albumLabels).sort(([a],[b])=>b.length-a.length)) html=html.replaceAll(from,to)
   }
   const cards=html.split('const CARDS = [')[1].split('];')[0].split('},').map(entry=>{
     const get=key=>entry.match(new RegExp("\\b"+key+":'([^']+)'"))?.[1]
     const title=get('title'),sub=get('sub'),src=get('img'),video=get('vsrc')
     const tag=video?`<video playsinline controls preload="none" poster="${src}" src="${video}" aria-label="${title}"></video>`:`<img src="${src}" alt="${title}" loading="lazy">`
     return `<figure>${tag}<figcaption>${title}<small>${sub}</small></figcaption></figure>`
   }).join('')
   if (cards.includes('undefined')) throw Error('Incomplete LIFE card')
   emit(zh?'zh/life.html':'life.html',html.replace('{{grid}}',cards))
 }
}

// All immutable media, including the gallery URLs, must reference the exact file revision.
fs.mkdirSync(R('dist/zh'), {recursive:true})
fs.mkdirSync(R('dist/assets'), {recursive:true})
const fingerprint = new Map()
for (const file of fs.readdirSync(R('assets'), {withFileTypes:true})) {
  if (!file.isFile()) continue
  const src=R('assets',file.name)
  const hash=crypto.createHash('sha1').update(fs.readFileSync(src)).digest('hex').slice(0,8)
  fingerprint.set(file.name,hash)
  fs.copyFileSync(src,R('dist/assets',file.name))
}

function emit(name, html) {
  const result=html.replace(/assets\/([\w.-]+\.(?:jpg|png|svg|webp|mp4|m4a|js))(?:\?v=[a-f0-9]+)?/g,(_,file)=>{
    if(!fingerprint.has(file)) throw Error('Missing asset in '+name+': '+file)
    return 'assets/'+file+'?v='+fingerprint.get(file)
  })
  if (/\{\{[\w]+\}\}/.test(result)) throw Error('Unresolved token in '+name)
  const bytes=Buffer.byteLength(result)
  if(name.endsWith('index.html') && bytes>280*1024)throw Error('Homepage exceeds 280 KiB')
  fs.writeFileSync(R('dist',name),result)
  console.log('built dist/'+name,bytes,'bytes')
}

emit('index.html', render(en))
emit('zh/index.html', render(chinese))
buildAlbum()
fs.writeFileSync(R('dist/robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n')
fs.writeFileSync(R('dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc></url>
  <url><loc>${site}zh/</loc></url>
</urlset>
`)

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

/zh/
  Cache-Control: public, max-age=0, must-revalidate

/zh/index.html
  Cache-Control: public, max-age=0, must-revalidate

/zh/life
  Cache-Control: public, max-age=0, must-revalidate

/zh/life.html
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;
fs.writeFileSync(R('dist/_headers'), headers, 'utf8');
