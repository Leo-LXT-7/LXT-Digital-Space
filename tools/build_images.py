"""
生成响应式图片：把 assets 下 3200px 宽的封面缩成 1600px 宽的 -1600.jpg
用法： python tools/build_images.py
依赖： pip install pillow
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")
TARGETS = ["thinking-lab-cover.jpg", "duzheng-cover.jpg", "football-edge-cover.jpg", "pawverse-cover.jpg"]

for name in TARGETS:
    src = os.path.join(ASSETS, name)
    if not os.path.exists(src):
        print("skip (missing):", name)
        continue
    out = os.path.join(ASSETS, name.replace(".jpg", "-1600.jpg"))
    im = Image.open(src).convert("RGB")
    if im.width > 1600:
        h = round(im.height * 1600 / im.width)
        im = im.resize((1600, h), Image.LANCZOS)
    im.save(out, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"{os.path.basename(out):34s} {im.width}x{im.height}  {os.path.getsize(out)/1024:.0f} KB")