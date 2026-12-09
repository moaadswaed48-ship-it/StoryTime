import sys
from PIL import Image, ImageDraw
out = sys.argv[1]; ims = sys.argv[2:]
m = Image.new('RGB', (1024 * len(ims), 1024), (120, 160, 200))
for i, p in enumerate(ims):
    a = Image.open(p).convert('RGBA'); m.paste(a, (1024 * i, 0), a)
d = ImageDraw.Draw(m)
for i in range(len(ims)):
    for k in range(0, 1024, 50):
        col = (255, 255, 0) if k % 100 == 0 else (90, 90, 90)
        d.line([(1024 * i + k, 0), (1024 * i + k, 1023)], fill=col, width=1)
        d.line([(1024 * i, k), (1024 * i + 1023, k)], fill=col, width=1)
        if k % 100 == 0:
            d.text((1024 * i + k + 2, 2), str(k), fill=(255, 255, 255)); d.text((1024 * i + 2, k + 2), str(k), fill=(255, 255, 255))
m.save(out, quality=90)
