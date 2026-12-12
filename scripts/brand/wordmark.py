"""Turns the word "StoryTime" set in Literata 600 into one SVG path, so the word-mark never waits for a web font
(favicon, share picture, emails, the first paint of the header).

  python scripts/brand/wordmark.py node_modules/@fontsource/literata/files/literata-latin-600-normal.woff2

Needs fonttools and brotli (a scratch virtualenv is enough; they are not project dependencies):
  pip install fonttools==4.55.3 brotli==1.1.0
Kerning comes from the font's own GPOS pair table (first format only, which is what Literata uses for these pairs);
`TRACK` adds a hair of even spacing. Prints the path data and its box. Literata is OFL-1.1: outlines may be used freely.
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

WORD = 'StoryTime'
TRACK = -6  # font units (1000 per em)

font = TTFont(sys.argv[1])
cmap = font.getBestCmap()
glyphs = font.getGlyphSet()
names = [cmap[ord(c)] for c in WORD]
upm = font['head'].unitsPerEm

def kern(a, b):
    total = 0
    gpos = font['GPOS'].table if 'GPOS' in font else None
    if not gpos:
        return 0
    for lookup in gpos.LookupList.Lookup:
        for sub in lookup.SubTable:
            if sub.LookupType == 9:
                sub = sub.ExtSubTable
            if sub.LookupType != 2:
                continue
            cov = sub.Coverage.glyphs
            if a not in cov:
                continue
            if sub.Format == 1:
                for rec in sub.PairSet[cov.index(a)].PairValueRecord:
                    if rec.SecondGlyph == b and rec.Value1 is not None:
                        total += rec.Value1.XAdvance or 0
            elif sub.Format == 2:
                c1 = sub.ClassDef1.classDefs.get(a, 0)
                c2 = sub.ClassDef2.classDefs.get(b, 0)
                v = sub.Class1Record[c1].Class2Record[c2].Value1
                if v is not None:
                    total += v.XAdvance or 0
    return total

pen = SVGPathPen(glyphs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
bounds = BoundsPen(glyphs)
x = 0
for i, n in enumerate(names):
    if i:
        x += kern(names[i - 1], n) + TRACK
    for p in (pen, bounds):
        glyphs[n].draw(TransformPen(p, (1, 0, 0, -1, x, 0)))
    x += glyphs[n].width
print('upm', upm, 'advance', x, 'bounds', bounds.bounds)
print(pen.getCommands())
