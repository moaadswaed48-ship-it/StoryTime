import sys
from PIL import Image, ImageDraw
out = sys.argv[1]; specs = sys.argv[2:]  # name:x0,y0,x1,y1
S = 3; tiles = []
for sp in specs:
    name, box = sp.split(':'); x0, y0, x1, y1 = map(int, box.split(','))
    a = Image.open(f'in/{name}/front-rgba.png').convert('RGBA')
    bg = Image.new('RGB', a.size, (120, 160, 200)); bg.paste(a, (0, 0), a)
    t = bg.crop((x0, y0, x1, y1)).resize(((x1 - x0) * S, (y1 - y0) * S), Image.LANCZOS)
    d = ImageDraw.Draw(t)
    for x in range((x0 // 20 + 1) * 20, x1, 20):
        d.line([((x - x0) * S, 0), ((x - x0) * S, t.size[1])], fill=(255, 255, 0) if x % 100 == 0 else (70, 70, 70), width=1)
        d.text(((x - x0) * S + 2, 2), str(x), fill=(255, 255, 255))
    for y in range((y0 // 20 + 1) * 20, y1, 20):
        d.line([(0, (y - y0) * S), (t.size[0], (y - y0) * S)], fill=(255, 255, 0) if y % 100 == 0 else (70, 70, 70), width=1)
        d.text((2, (y - y0) * S + 2), str(y), fill=(255, 255, 255))
    tiles.append(t)
m = Image.new('RGB', (sum(t.size[0] for t in tiles) + 10 * len(tiles), max(t.size[1] for t in tiles)))
x = 0
for t in tiles: m.paste(t, (x, 0)); x += t.size[0] + 10
m.save(out, quality=88); print(m.size)
