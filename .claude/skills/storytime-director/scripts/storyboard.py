#!/usr/bin/env python3
"""Tile key-shot pictures into one labelled storyboard grid (shot number, framing, lens, move, length under each).

    python3 storyboard.py OUT.jpg IMG [IMG ...] [--shots shots.json] [--cols 3] [--w 480] [--title "A13 storyboard"]
    python3 storyboard.py --selftest

Each picture is matched to its shot from the file path: a shot id in the path (".../S3/f0264.png" or "S3.png") or,
failing that, a frame number ("f0264", "frame-264") that falls inside a shot. Without --shots the label is the file
name, as in a plain contact sheet. The pictures must come from the REAL scene code (a small, preview-quality render
of the actual shot), never a mock-up: a storyboard that the scene code cannot reproduce proves nothing.

Labels under each tile: line 1 "S3  5.0 s  f264   wide · ground · 40 mm · track" (shot, length and frame always
shown; the camera words are cut to fit); line 2 the shot's action, cut to the tile width. Words appear only on this working sheet, never in the film.

Adapted for StoryTime from core/render/sheet.py of Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), MIT:

    Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab

    Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
    documentation files (the "Software"), to deal in the Software without restriction, including without limitation
    the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
    to permit persons to whom the Software is furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all copies or substantial portions of
    the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
    THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
    CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
    IN THE SOFTWARE.
"""
import argparse
import json
import os
import shutil
import re
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

BG, FG, DIM, ACC = (22, 22, 26), (236, 236, 236), (160, 160, 168), (242, 190, 92)
FONT_DIRS = ('/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu', '/Library/Fonts')


def font(size, bold=False):
    name = 'DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'
    for d in FONT_DIRS:
        p = os.path.join(d, name)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def match(path, shots):
    """Returns (shot row or None, film frame or None) for a picture path."""
    by_id = {s['id']: s for s in shots}
    parts = re.split(r'[/\\._\- ]+', path)
    frame = None
    m = re.findall(r'(?:^|[/\\_\-.])(?:f|frame-?)(\d{1,6})(?=\D*$|[/\\_\-.])', path)
    if m:
        frame = int(m[-1])
    for p in reversed(parts):
        if p in by_id:
            return by_id[p], frame
    if frame is not None:
        for s in shots:
            if s.get('render_first', s['first']) <= frame <= s.get('render_last', s['last']):
                return s, frame
    return None, frame


def fit(d, text, f, width):
    if d.textlength(text, font=f) <= width:
        return text
    while text and d.textlength(text + '…', font=f) > width:
        text = text[:-1]
    return text.rstrip() + '…'


def build(out, files, shots=None, fps=24, cols=3, w=480, title=None):
    if not files:
        raise SystemExit('no pictures given')
    im0 = Image.open(files[0])
    h = w * im0.height // im0.width
    rows = (len(files) + cols - 1) // cols
    f1, f2, ft = font(max(12, w // 32), bold=True), font(max(11, w // 38)), font(max(14, w // 24), bold=True)
    lab = f1.size + f2.size + 16
    pad = 10
    head = ft.size + 20 if title else 0
    S = Image.new('RGB', (cols * (w + pad) + pad, head + rows * (h + lab + pad) + pad), BG)
    d = ImageDraw.Draw(S)
    if title:
        d.text((pad, 10), title, fill=FG, font=ft)
    for k, fp in enumerate(files):
        im = Image.open(fp).convert('RGB').resize((w, h), Image.LANCZOS)
        x = pad + (k % cols) * (w + pad)
        y = head + pad + (k // cols) * (h + lab + pad)
        S.paste(im, (x, y))
        sh, frame = match(fp, shots or [])
        ty = y + h + 5
        if sh:
            n = sh['last'] - sh['first'] + 1
            bits = [sh.get('framing'), sh.get('angle'), f'{sh["lens_mm"]} mm' if sh.get('lens_mm') else None,
                    sh.get('move')]
            spec = ' · '.join(str(b) for b in bits if b)
            lead = f'{sh["id"]}  {n / fps:.1f} s' + (f'  f{frame}' if frame else '') + '   '
            idw = d.textlength(lead, font=f1)
            d.text((x, ty), lead, fill=ACC, font=f1)
            d.text((x + idw, ty), fit(d, spec, f1, w - idw), fill=FG, font=f1)
            line2 = sh.get('action') or sh.get('name') or ''
        else:
            d.text((x, ty), fit(d, os.path.basename(fp), f1, w), fill=FG, font=f1)
            line2 = ''
        d.text((x, ty + f1.size + 4), fit(d, line2, f2, w), fill=DIM, font=f2)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    S.save(out, quality=88)
    return S.size


def selftest():
    tmp = tempfile.mkdtemp(prefix='storyboard-selftest-')
    shots = [{'id': 'S1', 'first': 1, 'last': 48, 'framing': 'wide', 'angle': 'eye-level', 'lens_mm': 28,
              'move': 'locked', 'action': 'A hill at dawn'},
             {'id': 'S2', 'first': 49, 'last': 120, 'render_last': 126, 'framing': 'close', 'lens_mm': 85,
              'move': 'push-in', 'action': 'A very long action line that must be shortened to fit under the tile'}]
    files = []
    for name, col in (('S1/f0024.png', (200, 120, 60)), ('S2/f0080.png', (60, 120, 200)), ('frame-0125.png', (90, 160, 90))):
        p = os.path.join(tmp, name)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        Image.new('RGB', (320, 180), col).save(p)
        files.append(p)
    assert match(files[0], shots)[0]['id'] == 'S1'
    assert match(files[2], shots) == (shots[1], 125), match(files[2], shots)
    out = os.path.join(tmp, 'board.jpg')
    size = build(out, files, shots, cols=2, w=240, title='selftest')
    im = Image.open(out)
    assert im.size == size and im.width == 2 * 250 + 10, im.size
    print('  ok  matched shots by folder and by frame number; sheet', size)
    shutil.rmtree(tmp, ignore_errors=True)
    print('SELFTEST PASS')


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0],
                                 formatter_class=argparse.RawDescriptionHelpFormatter,
                                 epilog=__doc__.split('Adapted for')[0])
    ap.add_argument('out', nargs='?')
    ap.add_argument('images', nargs='*')
    ap.add_argument('--shots', help='shots.json, for the labels')
    ap.add_argument('--cols', type=int, default=3)
    ap.add_argument('--w', type=int, default=480, help='tile width in pixels')
    ap.add_argument('--title')
    ap.add_argument('--selftest', action='store_true')
    a = ap.parse_args()
    if a.selftest:
        selftest()
        return 0
    if not a.out or not a.images:
        ap.error('give OUT.jpg and the pictures')
    shots, fps = [], 24
    if a.shots:
        with open(a.shots) as f:
            S = json.load(f)
        shots, fps = S['shots'], S.get('fps', 24)
    size = build(a.out, a.images, shots, fps, a.cols, a.w, a.title)
    print(a.out, size)
    return 0


if __name__ == '__main__':
    sys.exit(main())
