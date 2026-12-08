// 一次性脚本：把 hero 里的研究图 SVG 换成广西那张照片，SVG 存档到 src/art/study-01.svg
import fs from 'node:fs';

const tplPath = 'src/template.html';
let html = fs.readFileSync(tplPath, 'utf8');

const openTag = '        <div class="hero-art">';
const start = html.indexOf(openTag);
if (start < 0) throw new Error('hero-art 未找到');

const svgStart = html.indexOf('<svg', start);
const svgEnd = html.indexOf('</svg>', svgStart) + '</svg>'.length;
const svg = html.slice(svgStart, svgEnd);

fs.mkdirSync('src/art', { recursive: true });
fs.writeFileSync('src/art/study-01.svg', svg, 'utf8');

const closeDiv = html.indexOf('</div>', svgEnd) + '</div>'.length;
const photoBlock = `        <div class="hero-photo">
          <img src="{{HERO_PHOTO}}" alt="{{HERO_PHOTO_ALT}}" width="1000" height="1250" fetchpriority="high" decoding="async">
        </div>`;

html = html.slice(0, start) + photoBlock + html.slice(closeDiv);
fs.writeFileSync(tplPath, html, 'utf8');
console.log('ok, svg bytes', svg.length);