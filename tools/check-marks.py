from PIL import Image
import os, sys

files = ['assets/portrait-main.jpg', 'assets/life-ridge.jpg', 'assets/ridge-flag.jpg',
         'assets/thinking-lab-cover.jpg', 'assets/duzheng-cover.jpg',
         'assets/football-edge-cover.jpg', 'assets/og-cover.jpg']

out = 'screenshots/review/marks'
os.makedirs(out, exist_ok=True)

tiles = []
for f in files:
    im = Image.open(f).convert('RGB')
    w, h = im.size
    cw, ch = int(w * 0.28), int(h * 0.16)
    parts = [im.crop((0, 0, cw, ch)), im.crop((w - cw, 0, w, ch)),
             im.crop((0, h - ch, cw, h)), im.crop((w - cw, h - ch, w, h))]
    # 统一缩放到 320 宽
    tw = 320
    row = []
    for p in parts:
        th = int(p.height * tw / p.width)
        row.append(p.resize((tw, th), Image.LANCZOS))
    sheet = Image.new('RGB', (tw * 4 + 30, row[0].height + 28), (255, 255, 255))
    for i, p in enumerate(row):
        sheet.paste(p, (i * (tw + 10), 24))
    sheet.save(os.path.join(out, os.path.basename(f).replace('.jpg', '-corners.png')))
    print(f, im.size)