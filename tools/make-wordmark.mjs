/**
 * 生成卡片底栏的 LXT 字标：Bodoni Moda → SVG 路径（输出 src/art/lxt-wordmark.svg）
 * 用法（一次性）：npm i fontkit，并把 bodoni-moda-latin-400-normal.woff2 放到 ./.specimen/fonts/
 * 产物已入库，日常构建不需要再跑本脚本。
 */import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const fontkit = require('fontkit');

const font = fontkit.openSync('D:\\LXT Digital Space\\.specimen\\fonts\\bodoni-moda-latin-400-normal.woff2');
const upm = font.unitsPerEm;
const TRACK = 0.16 * upm;            // 与定稿字距一致
const run = font.layout('LXT');

let x = 0;
const items = [];
let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

run.glyphs.forEach((g, i) => {
  const b = g.path.bbox;
  minX = Math.min(minX, b.minX + x);
  maxX = Math.max(maxX, b.maxX + x);
  minY = Math.min(minY, -b.maxY);   // y 翻转后的包围盒
  maxY = Math.max(maxY, -b.minY);
  items.push({ d: g.path.toSVG(), x });
  x += (run.positions[i] ? run.positions[i].xAdvance : g.advanceWidth) + (i < run.glyphs.length - 1 ? TRACK : 0);
});

const pad = 6;
const vb = [minX - pad, minY - pad, (maxX - minX) + pad * 2, (maxY - minY) + pad * 2];
const n = (v) => Math.round(v * 100) / 100;

const body = items
  .map((it) => `<path transform="translate(${n(it.x)} 0) scale(1 -1)" d="${it.d}"/>`)
  .join('');

const svg = `<svg viewBox="${vb.map(n).join(' ')}" role="img" aria-label="LXT" focusable="false"><g fill="currentColor">${body}</g></svg>`;

fs.writeFileSync('D:\\LXT Digital Space\\src\\art\\lxt-wordmark.svg', svg + '\n', 'utf8');
console.log('viewBox', vb.map(n).join(' '), 'ratio', (vb[2] / vb[3]).toFixed(3), 'bytes', svg.length);
