from PIL import Image

im = Image.open('assets/portrait-main.jpg').convert('RGB')
w, h = im.size
# 左袖/腰部 logo 区域放大看（原图右侧下方）
crop = im.crop((int(w*0.55), int(h*0.60), int(w*0.95), int(h*0.85))).resize((900, 700), Image.LANCZOS)
crop.save('screenshots/review/marks/portrait-logo-zoom.png')
print('ok', crop.size)