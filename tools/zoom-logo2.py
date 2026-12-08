from PIL import Image

SRC = r'C:\Users\L\AppData\Local\Doubao\User Data\ClipboardTemp\c1ffaaa8-a8ce-4053-8198-b35a9c2a7549.png'
im = Image.open(SRC).convert('RGB')
crop = im.crop((700, 900, 900, 1050)).resize((800, 600), Image.LANCZOS)
crop.save('screenshots/review/marks/logo-orig-zoom.png')
print(im.size, crop.size)