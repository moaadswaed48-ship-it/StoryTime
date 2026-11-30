"""Draws a story's book pages with Nano Banana Pro (scripts/nanobanana.py), from the story's own files.

Usage (the key is read from GEMINI_KEY_FILE; it is never printed or written into the project):
  GEMINI_KEY_FILE=... python3 -I scripts/book-pages.py STORY OUTDIR [PAGE ...] [--try N] [--extra-ref FILE]

For each page it writes OUTDIR/pNN-tN.png (the raw picture) and OUTDIR/pNN-tN.txt (the prompt sent). It sends:
the label-free style sheet, one approved page, the sheets of exactly the characters named in the page's art note,
and every --extra-ref (normally the story's approved page 1, so the place stays the same). It stops at the first
refusal (a 429 or a billing error): free allowance only, never a retry loop. Picking, compressing and saving the
finals to content/stories/<id>/pages/NN.webp is a separate, looked-at step (docs/HANDOFF.md, "Book pictures").
"""
import json, os, re, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STYLE = ['docs/film/reference/approved-look-30nov/a04-sheet-nolabels.jpg', 'docs/film/reference/approved-look-30nov/a04-p5.jpg']
MODEL = 'gemini-3-pro-image'
ASPECT = '3:4'  # the reader's page: 4:5 on a desktop, taller on a phone (object-fit: cover keeps the middle)

# Core characters (docs/film/cast/CAST.md): sheet file, the words that name them in an art note, and a short look.
CORE = {
    'core-maya': ('docs/film/cast/maya-sheet.jpg', [r'\bMaya\b'],
                  'Maya, a girl of about 5: warm tan skin, light freckles, round red-orange glasses, dark brown hair in a '
                  'high ponytail with a teal hair tie, a plum-purple corduroy pinafore dress over a cream-and-coral '
                  'striped long-sleeved top, teal leggings, white trainers with coral laces.'),
    'core-sari': ('docs/film/cast/sari-sheet.jpg', [r"\bSari\b(?!['’]s father)"],
                  'Sari, a boy of about 5: a big mop of tight dark-chestnut curls, freckles, rosy cheeks, a mustard-yellow '
                  'knitted hoodie with cream drawstrings, dark teal jeans with rolled cuffs, red trainers.'),
    'core-baba': ('docs/film/cast/baba-sheet.jpg', [r'\bKarim\b'],
                  'Baba Karim, Sari\'s father, a man in his thirties: short swept-back black hair, a short neat black beard, '
                  'a light-blue striped shirt with rolled sleeves, a brown belt, grey trousers.'),
}

# What stays the same on every page of one story: the place, props and the story's own costume pieces.
STORY = {
    'b03': {
        'place': 'Setting (identical on every page): a quiet sunny town street in summer. A pale cream four-storey block of '
                 'flats with a row of simple balconies with white railings; on the first-floor balcony, terracotta pots '
                 'of red geraniums and green herbs. In front of it a wide pavement of large light-grey square slabs, a '
                 'wooden bench, a dark-green lamp post, a low kerb, a narrow road. The building\'s green front door has a '
                 'doorstep of two pale stone steps. No cars, no shop signs, no house numbers.',
        'props': 'The chalk box: an open small cardboard box of fat coloured chalk sticks.',
        # The prop that changes through the story, page by page (said in every prompt, or the model guesses).
        'stage': {
            1: 'Nothing is drawn on the pavement yet: the slabs are clean.',
            2: 'The chalk sun on the pavement: a big flat yellow chalk circle with an orange middle, child\'s chalk '
               'strokes. It has NO beams, NO face and NO stripe.',
            **{n: 'The chalk sun on the pavement: a big flat yellow chalk circle with an orange middle. It has NO beams '
                  'and NO face yet. One clear grey scooter-tyre stripe runs straight across it through the middle and '
                  'out beyond its edge.' for n in range(3, 9)},
            9: 'The chalk sun on the pavement: the yellow circle with its orange middle, now with many new chalk beams '
               'all round it (long, short, straight, wiggly, yellow and orange). The grey tyre stripe is clearly '
               'visible and grey: it runs out from the middle like one long grey beam among the yellow ones. No face yet.',
            10: 'The chalk sun: circle, orange middle, many yellow and orange beams, the long grey stripe as one beam. '
                'Its face is being drawn: two round chalk eyes, a wide chalk smile, and big dark chalk sunglasses drawn '
                'over the eyes on the pavement.',
            **{n: 'The FINISHED chalk sun: circle with orange middle, many yellow and orange beams, a chalk face with '
                  'big dark chalk sunglasses and a wide smile, and the long grey stripe as its longest beam.'
               for n in range(11, 14)},
        },
        'wear': {
            'core-maya': 'In this story Maya also wears a pale straw-yellow sun hat over her ponytail (the ponytail still '
                         'shows at the back).',
            'core-sari': 'In this story Sari also wears a round teal bike helmet over his curls (curls peek out at the '
                         'edges) and rides a small red two-wheeled kick scooter.',
        },
    },
}

TEMPLATE = """A children's picture-book page, ages 4 to 5. Draw in exactly the look of the reference pictures: a \
feature-film-style 3D cartoon, soft rounded forms, big glossy eyes with catchlights, rosy cheeks, warm natural \
sunlight with soft shadows, saturated but natural colours, gentle depth of field, no outlines.

{place}
{props}

Characters on this page, ONLY these, each exactly once (copy faces, hair, skin and clothes from their character \
sheets; ignore the sheets' layout and background):
{cast}
No other people anywhere in the picture, not even far away or in windows.

The page: {art}

Composition: portrait page, 3:4. {zone} Keep every face and the main action inside the middle two-thirds of the \
width, because the sides may be cropped on a phone. Natural, simple hands with five fingers.

Absolutely no words, letters, numbers, signs, logos, captions or labels anywhere in the picture."""

# On a phone the words' band reaches about half the page height (B03 check, 30 Nov 2026), so the calm band is half.
ZONE = {
    'top': 'The top half of the page must be a calm, plain, softly lit area ({calm}) with no faces, hands, characters or '
           'important details in it; all characters, faces and the action sit in the lower half.',
    'bottom': 'The bottom half of the page must be a calm, plain, softly lit area ({calm}) with no faces, hands, '
              'characters or important details in it; all characters, faces and the action sit in the upper half.',
}


def calm_of(art: str) -> str:
    """The art note ends with "Calm area: ..."; that phrase names what fills the calm band."""
    i = art.find('Calm area:')
    return art[i + len('Calm area:'):].strip().rstrip('.') if i >= 0 else 'plain background'


def prompt_for(story_id: str, page: dict, cast: list) -> tuple[str, list]:
    s = STORY[story_id]
    art = page['art'].split('Calm area:')[0].strip()
    lines, sheets = [], []
    for c in cast:
        sheet, words, look = CORE[c['ref']]
        if any(re.search(w, page['art']) for w in words):
            lines.append('- ' + look + (' ' + s['wear'][c['ref']] if c['ref'] in s['wear'] else ''))
            sheets.append(sheet)
    zone = ZONE[page['zone']['v']].format(calm=calm_of(page['art']))
    props = ' '.join(x for x in (s.get('stage', {}).get(page['n'], ''), s.get('props', '')) if x)
    text = TEMPLATE.format(place=s['place'], props=props, cast='\n'.join(lines), art=art, zone=zone)
    return text, sheets


def main() -> None:
    args = sys.argv[1:]
    tries, extra = 1, []
    while '--try' in args:
        i = args.index('--try'); tries = int(args[i + 1]); del args[i:i + 2]
    while '--extra-ref' in args:
        i = args.index('--extra-ref'); extra.append(args[i + 1]); del args[i:i + 2]
    story_id, out, *nums = args
    folder = os.path.join(ROOT, 'content/stories', story_id)
    story = json.load(open(os.path.join(folder, 'story.json')))
    cast = json.load(open(os.path.join(folder, 'cast.json')))
    os.makedirs(out, exist_ok=True)
    pages = [p for p in story['pages'] if not nums or str(p['n']) in nums]
    for p in pages:
        text, sheets = prompt_for(story_id, p, cast)
        base = os.path.join(out, f"p{p['n']:02d}-t{tries}")
        open(base + '.txt', 'w').write(text + '\n\nAdd-on for this try: ' + os.environ.get('NOTE', '') if os.environ.get('NOTE') else text)
        refs = [os.path.join(ROOT, r) for r in STYLE + sheets] + extra
        t0 = time.time()
        r = subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'scripts/nanobanana.py'), MODEL, base + '.png', base + '.txt', *refs],
                           env={**os.environ, 'AR': ASPECT}, capture_output=True, text=True)
        msg = (r.stdout + r.stderr).strip().splitlines()
        print(f"page {p['n']} try {tries}: {time.time() - t0:.0f} s, sheets {[os.path.basename(x) for x in sheets]}, {msg[-1][:160] if msg else ''}", flush=True)
        if r.returncode != 0 or not os.path.exists(base + '.png'):
            if any(k in r.stdout for k in ('HTTP 429', 'RESOURCE_EXHAUSTED', 'billing', 'HTTP 403')):
                print('Stopped: the free allowance refused the call (no retry).'); sys.exit(2)
            print('Failed: ' + ' | '.join(msg[-3:])[:600])


if __name__ == '__main__':
    main()
