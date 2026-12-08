"""
字体子集化
---------
把 assets/fonts-src/ 下的原始字体裁剪成只包含页面实际用到的字符，
输出 woff2 到 assets/fonts/。build.mjs 会把它们以 base64 内联进页面。

用法：  python tools/subset_fonts.py
依赖：  pip install fonttools brotli
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "fonts-src")
OUT = os.path.join(ROOT, "assets", "fonts")
TEXT_FILES = ["src/data.js", "src/template.html", "src/main.js"]

# 字体清单：(源文件, 输出文件)
FONTS = [
    ("newsreader-300.woff2", "newsreader-300.woff2"),
    ("newsreader-400.woff2", "newsreader-400.woff2"),
    ("newsreader-400i.woff2", "newsreader-400-italic.woff2"),
    ("inter-400.woff2", "inter-400.woff2"),
    ("inter-500.woff2", "inter-500.woff2"),
    ("noto-serif-sc-400.otf", "noto-serif-sc-400.woff2"),
]

EXTRA = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" \
        " .,:;!?/\\|-_—–·…“”‘’()[]{}=+*&%#@<>^~\"'`$" \
        "，。、：；！？／＼｜－——·…“”‘’（）【】｛｝＝＋＊＆％＃＠《》〈〉￥"


def collect_chars():
    chars = set(EXTRA)
    for rel in TEXT_FILES:
        path = os.path.join(ROOT, rel)
        with open(path, encoding="utf-8") as f:
            raw = f.read()
        raw = re.sub(r"<[^>]+>", " ", raw)          # 去掉标签
        raw = re.sub(r"&[a-zA-Z]+;", "&", raw)      # 实体当作 &
        raw = re.sub(r"^\s*//.*$", "", raw, flags=re.M)
        raw = re.sub(r"/\*[\s\S]*?\*/", " ", raw)
        chars.update(raw)
    chars = {c for c in chars if c.strip() or c == " "}
    return chars


def main():
    os.makedirs(OUT, exist_ok=True)
    chars = collect_chars()
    chars_file = os.path.join(ROOT, ".build-chars.txt")
    with open(chars_file, "w", encoding="utf-8") as f:
        f.write("".join(sorted(chars)))
    print(f"charset: {len(chars)} characters")

    for src_name, out_name in FONTS:
        src = os.path.join(SRC, src_name)
        out = os.path.join(OUT, out_name)
        if not os.path.exists(src):
            print(f"  skip (missing source): {src_name}")
            continue
        cmd = [
            sys.executable, "-m", "fontTools.subset", src,
            f"--text-file={chars_file}",
            "--flavor=woff2",
            f"--output-file={out}",
            "--layout-features=kern,liga,calt,ccmp,locl,mark,mkmk",
            "--drop-tables+=DSIG",
            "--name-IDs=1,2,3,4,6",
            "--recalc-bounds",
        ]
        subprocess.run(cmd, check=True)
        size = os.path.getsize(out)
        print(f"  {out_name:32s} {size/1024:8.1f} KB")


if __name__ == "__main__":
    main()