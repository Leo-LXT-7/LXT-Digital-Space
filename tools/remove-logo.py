from PIL import Image, ImageFilter, ImageDraw

SRC = 'assets/portrait-main.jpg'
im = Image.open(SRC).convert('RGB')

x0, y0, x1, y1 = 550, 762, 700, 812
dw, dh = x1 - x0, y1 - y0

patch = im.crop((x0, y0 - dh - 6, x1, y0 - 6)).filter(ImageFilter.GaussianBlur(1.2))

mask = Image.new('L', (dw, dh), 0)
d = ImageDraw.Draw(mask)
d.rectangle([6, 6, dw - 7, dh - 7], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(3))

out = im.copy()
out.paste(patch, (x0, y0), mask)
out.save('screenshots/review/marks/portrait-patched.jpg', quality=95)

z = out.crop((x0 - 90, y0 - 70, x1 + 60, y1 + 40)).resize((900, 700), Image.LANCZOS)
z.save('screenshots/review/marks/portrait-patched-zoom.png')
print('ok')