"""Makes the small Arabic font files the site loads first (src/fonts/naskh-{400,500,600}.woff2).

  python scripts/brand/subset-fonts.py

The @fontsource "arabic" files of Noto Naskh Arabic carry every language written in the Arabic script and the old
presentation forms: about 55 KB a weight. The site's Arabic is Modern Standard Arabic, so the first file a visitor
loads keeps the main Arabic block only (all letters, vowel marks and Arabic punctuation; every joining form and
ligature those letters need stays, with all of the font's layout rules): about 27 KB a weight. Nothing is lost: the
full @fontsource file stays in the family for the other ranges (src/fonts/fonts.css) and loads only if a page shows
such a character (a name typed in Urdu, say).

Needs fonttools and brotli in a scratch virtualenv (not project dependencies):
  pip install fonttools==4.55.3 brotli==1.1.0
Noto Naskh Arabic is OFL-1.1 with no reserved font name: a subset may be made and served under the same name.
Run again whenever the pinned @fontsource/noto-naskh-arabic version changes. Keep CORE in step with fonts.css.
"""
from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / 'node_modules/@fontsource/noto-naskh-arabic/files'
OUT = ROOT / 'src/fonts'
CORE = 'U+0020,U+00A0,U+0600-06FF,U+200C-200E,U+2010,U+FDF2,U+FDFA-FDFD,U+FEFF'

OUT.mkdir(exist_ok=True)
for weight in (400, 500, 600):
    source = SRC / f'noto-naskh-arabic-arabic-{weight}-normal.woff2'
    target = OUT / f'naskh-{weight}.woff2'
    subset.main([str(source), f'--unicodes={CORE}', '--layout-features=*', '--flavor=woff2', f'--output-file={target}'])
    print(target.name, source.stat().st_size, '->', target.stat().st_size)
