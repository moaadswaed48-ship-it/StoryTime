"""Lays out the preview sheets with Pillow (run with the system python3, not Blender).

    python3 src/studio3d/toon/sheets.py variants <folder with a04_*.png> <out.jpg> [timings.txt]
    python3 src/studio3d/toon/sheets.py model <folder with cells + palette.json> <out.jpg> ["look name"]
    python3 src/studio3d/toon/sheets.py strip <out.jpg> <label=file.png> ...
    python3 src/studio3d/toon/sheets.py compare <reference.jpg> <hero.png> <wide.png> <medium.png> <close.png> <out.jpg>
"""
import json
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

INK = (42, 24, 56)
PAPER = (247, 236, 217)
FD = "/usr/share/fonts/opentype/inter/"


def font(size, bold=False):
    try:
        return ImageFont.truetype(FD + ("Inter-Bold.otf" if bold else "Inter-Regular.otf"), size)
    except OSError:
        return ImageFont.load_default()


def variants(folder, out, timings=None):
    cols = [("plastic", "Glossy plastic toy"), ("clay", "Soft clay"), ("cel", "Flat cel")]
    rows = [("wide", "Wide"), ("medium", "Medium"), ("close", "Close-up")]
    cw, ch, m, head, lab = 800, 450, 18, 176, 0
    times = {}
    if timings and os.path.exists(timings):
        for line in open(timings):
            mt = re.search(r"variant=(\w+) shot=(\w+) run=(\d+) seconds=([\d.]+) cpu=([\d.]+).*load=([\d.]+)", line)
            if mt and int(mt.group(3)) > 1:
                times.setdefault(mt.group(1), []).append((float(mt.group(4)), float(mt.group(5)) / 4,
                                                          float(mt.group(6))))
    W = m + (cw + m) * 3
    H = head + (ch + m) * 3 + 10
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.text((m, 18), "StoryTime toon look: one scene, three looks", font=font(40, True), fill=INK)
    d.text((m, 68), "Story A04 \"Slow, Slow, Together\". Drawn in code with Blender Cycles, 1280x720, no AI pictures.",
           font=font(22), fill=INK)
    for c, (v, title) in enumerate(cols):
        x = m + c * (cw + m)
        t = title
        d.text((x, 108), t, font=font(28, True), fill=INK)
        if v in times:
            ws = [a[0] for a in times[v]]
            cs = [a[1] for a in times[v]]
            ls = [a[2] for a in times[v]]
            sub = "%.1f-%.1f s a picture of pure work; %.1f-%.1f s on the clock, machine load %.0f-%.0f" % (
                min(cs), max(cs), min(ws), max(ws), min(ls), max(ls))
            d.text((x, 144), sub, font=font(18), fill=INK)
        for r, (s, rl) in enumerate(rows):
            p = os.path.join(folder, "a04_%s_%s.png" % (v, s))
            y = head + r * (ch + m)
            if os.path.exists(p):
                im.paste(Image.open(p).convert("RGB").resize((cw, ch), Image.LANCZOS), (x, y))
    im.save(out, quality=90)
    print("wrote", out, im.size)


def compare(ref, hero, wide, medium, close, out):
    """The owner's reference picture next to our own frames, labelled. The reference is a style target only."""
    m, pw = 36, 800
    W = m * 3 + pw * 2
    r = Image.open(ref).convert("RGB")
    ph = round(pw * r.height / r.width)
    hw = W - 2 * m
    fh = round(hw * 9 / 16)
    sw = (hw - m) // 2
    sh = round(sw * 9 / 16)
    H = 190 + ph + 70 + fh + 60 + sh + 110
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.text((m, 26), "StoryTime storybook look, next to the reference", font=font(46, True), fill=INK)
    d.text((m, 88), "Left: the owner's picture (a style target only; it is never used in the product).", font=font(22), fill=INK)
    d.text((m, 118), "Right and below: StoryTime's own world, story A04, drawn in code with Blender. No AI pictures.",
           font=font(22), fill=INK)
    y = 160
    d.text((m, y), "The reference", font=font(26, True), fill=INK)
    d.text((m * 2 + pw, y), "Ours: Sami and Grandpa on the garden path", font=font(26, True), fill=INK)
    y += 40

    def fit(path, w, h):
        a = Image.open(path).convert("RGB")
        s = max(w / a.width, h / a.height)
        a = a.resize((round(a.width * s), round(a.height * s)), Image.LANCZOS)
        x0, y0 = (a.width - w) // 2, (a.height - h) // 2
        return a.crop((x0, y0, x0 + w, y0 + h))

    im.paste(r.resize((pw, ph), Image.LANCZOS), (m, y))
    im.paste(fit(hero, pw, ph), (m * 2 + pw, y))
    y += ph + 26
    d.text((m, y), "Ours: the wide picture", font=font(26, True), fill=INK)
    y += 40
    im.paste(fit(wide, hw, fh), (m, y))
    y += fh + 22
    d.text((m, y), "Ours: medium", font=font(26, True), fill=INK)
    d.text((m * 2 + sw, y), "Ours: close-up", font=font(26, True), fill=INK)
    y += 40
    im.paste(fit(medium, sw, sh), (m, y))
    im.paste(fit(close, sw, sh), (m * 2 + sw, y))
    y += sh + 20
    d.text((m, y), "What still separates them is written in docs/previews/toon/README.md (the honest gap).",
           font=font(20), fill=INK)
    im = im.crop((0, 0, W, y + 44))
    im.save(out, quality=90)
    print("wrote", out, im.size)


def model(folder, out, look="flat cel"):
    W, m = 2400, 0
    cells = lambda n: Image.open(os.path.join(folder, n + ".png")).convert("RGB")
    views = ["front", "threeq", "side", "back"]
    vlabel = ["front", "three-quarter", "side", "back"]
    H = 3600
    paper = cells("turn_grandpa_front").getpixel((4, 4))     # the stage colour exactly as drawn
    im = Image.new("RGB", (W, H), paper)
    d = ImageDraw.Draw(im)
    d.text((40, 26), "A04 \"Slow, Slow, Together\": model sheet", font=font(46, True), fill=INK)
    d.text((40, 86), "StoryTime toon look, %s. Every figure is drawn in code. Grandpa is twice Sami's height; "
                     "both turnarounds are at the same scale." % look, font=font(22), fill=INK)

    def title(y, text):
        d.text((40, y), text, font=font(26, True), fill=INK)
        d.line((40, y + 38, W - 40, y + 38), fill=INK, width=2)

    y = 140
    title(y, "Turnaround")
    y += 50
    x = 40
    for v, vl in zip(views, vlabel):
        c = cells("turn_grandpa_" + v)
        im.paste(c, (x, y))
        d.text((x + 110, y + 604), "Grandpa, " + vl, font=font(18), fill=INK)
        x += 300
    x += 20
    for v, vl in zip(views, vlabel):
        c = cells("turn_sami_" + v)
        im.paste(c, (x, y))
        d.text((x + 80, y + 604), "Sami, " + vl, font=font(18), fill=INK)
        x += 270
    y += 650
    title(y, "Faces: whole parts are swapped, like a toy with spare faces")
    y += 50
    if "storybook" in look:
        d.rectangle((40, y - 50, W - 40, y - 14), fill=paper)
        title(y - 50, "Faces: eyes, brows and mouth are swapped as whole parts; the iris moves on its own")
    fs = [("face_sami_happy", "happy"), ("face_sami_wonder", "wonder"), ("face_sami_giggle", "giggle"),
          ("face_sami_worried", "a small worry"), ("face_sami_sleepy", "resting"),
          ("face_grandpa_warm", "warm"), ("face_grandpa_laugh", "soft laugh"), ("face_grandpa_nod", "slow nod"),
          ("face_grandpa_oh", "look!")]
    cw = 256
    x = 40
    for n, lb in fs:
        c = cells(n).resize((cw, cw), Image.LANCZOS)
        im.paste(c, (x, y))
        d.text((x + 10, y + cw + 6), lb, font=font(18), fill=INK)
        x += cw + 2
    y += cw + 50
    if os.path.exists(os.path.join(folder, "eyes_sami_ahead.png")):
        title(y, "Eyes: white, an iris with a gradient, a dark pupil, two catchlights, a soft lash line. They can look.")
        y += 50
        x = 40
        for n, lb in [("ahead", "straight ahead"), ("left", "to his right"), ("right", "to his left"), ("up", "up"),
                      ("down", "down")]:
            im.paste(cells("eyes_sami_" + n), (x, y))
            d.text((x + 10, y + 224), lb, font=font(18), fill=INK)
            x += 462
        y += 270
    title(y, "Key poses and the small cast")
    y += 50
    x = 40
    for n, lb in [("pose_sami_run", "Sami runs like a little plane"), ("pose_grandpa_steptap", "Step... tap: the stick first, then the foot"),
                  ("pose_together", "Slow, slow, together")]:
        c = cells(n)
        im.paste(c, (x, y))
        d.text((x + 16, y + 626), lb, font=font(18), fill=INK)
        x += c.width + 10
    gx = x + 30
    for i, (n, lb) in enumerate([("cr_ladybird", "ladybird"), ("cr_butterfly", "butterfly"), ("cr_bee", "bee"),
                                 ("cr_anemone", "red anemone")]):
        c = cells(n).resize((290, 290), Image.LANCZOS)
        cx, cy = gx + (i % 3) * 300, y + (i // 3) * 325
        im.paste(c, (cx, cy))
        d.text((cx + 10, cy + 292), lb, font=font(18), fill=INK)
    y += 680
    title(y, "Palette (the paint colours; the picture is warmer in the sun and cooler in shade)" if "storybook" in look
          else "Palette (colours in full light; shadow = colour x the shadow tint)")
    y += 54
    pal = json.load(open(os.path.join(folder, "palette.json")))
    sw, sh = 142, 62
    for group, items in pal.items():
        d.text((40, y + 18), group, font=font(20, True), fill=INK)
        x = 230
        for name, hx in items:
            rgb = tuple(int(hx.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
            d.rounded_rectangle((x, y, x + sw - 10, y + sh), radius=12, fill=rgb, outline=INK, width=3)
            d.text((x + 2, y + sh + 4), name, font=font(15), fill=INK)
            d.text((x + 2, y + sh + 22), hx.upper(), font=font(15, True), fill=INK)
            x += sw + 4
        y += sh + 62
    im = im.crop((0, 0, W, y + 6))
    im.save(out, quality=90)
    print("wrote", out, im.size)


def strip(out, items, cell=(640, 360), cols=None, title=None):
    cols = cols or len(items)
    rows = (len(items) + cols - 1) // cols
    m, lab = 12, 34
    top = 64 if title else 0
    im = Image.new("RGB", (m + (cell[0] + m) * cols, top + m + (cell[1] + lab + m) * rows), PAPER)
    d = ImageDraw.Draw(im)
    if title:
        d.text((m, 14), title, font=font(30, True), fill=INK)
    for i, it in enumerate(items):
        lb, p = it.split("=", 1)
        x = m + (i % cols) * (cell[0] + m)
        y = top + m + (i // cols) * (cell[1] + lab + m)
        im.paste(Image.open(p).convert("RGB").resize(cell, Image.LANCZOS), (x, y))
        d.text((x + 4, y + cell[1] + 5), lb, font=font(20, True), fill=INK)
    im.save(out, quality=90)
    print("wrote", out, im.size)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "variants":
        variants(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else None)
    elif cmd == "model":
        model(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else "flat cel")
    elif cmd == "compare":
        compare(*sys.argv[2:8])
    elif cmd == "strip":
        args = sys.argv[3:]
        title = None
        cols = None
        if args and args[0].startswith("--title="):
            title = args.pop(0)[8:]
        if args and args[0].startswith("--cols="):
            cols = int(args.pop(0)[7:])
        strip(sys.argv[2], args, title=title, cols=cols)
