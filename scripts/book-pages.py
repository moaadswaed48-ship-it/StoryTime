"""Draws a story's book pages with Nano Banana Pro (scripts/nanobanana.py), from the story's own files.

Usage (the key is read from GEMINI_KEY_FILE; it is never printed or written into the project):
  GEMINI_KEY_FILE=... python3 -I scripts/book-pages.py STORY OUTDIR [PAGE ...] [--try N] [--extra-ref FILE]

For each page it writes OUTDIR/pNN-tN.png (the raw picture) and OUTDIR/pNN-tN.txt (the prompt sent). It sends:
the page's location-bible view (docs/film/places/), the label-free style sheet, two approved golden-light A04 pages,
the sheets of exactly the characters named in the page's art note, their prop/costume sheets (Maya's sun hat), and
every --extra-ref (for example an approved page that shows the chalk sun's stage). It stops at the first
refusal (a 429 or a billing error): free allowance only, never a retry loop. Picking, compressing and saving the
finals to content/stories/<id>/pages/NN.webp is a separate, looked-at step (docs/HANDOFF.md, "Book pictures").
"""
import json, os, re, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Always sent: the label-free style sheet and two approved A04 pages, the golden-light standard (owner, 30 Nov:
# warm late golden sun, lush flowers, soft depth of field, blurred foreground flowers).
STYLE = ['docs/film/reference/approved-look-30nov/a04-sheet-nolabels.jpg',
         'docs/film/reference/approved-look-30nov/a04-p5.jpg', 'docs/film/reference/approved-look-30nov/a04-p1b.jpg']
PLACES = 'docs/film/places/'  # the location bible (PLACES.md): one fixed view per page, sent as a reference
MODEL = 'gemini-3-pro-image'
ASPECT = '3:4'  # the reader's page: 4:5 on a desktop, taller on a phone (object-fit: cover keeps the middle)

# Core characters (docs/film/cast/CAST.md): sheet file, the words that name them in an art note, and a short look.
CORE = {
    'core-maya': ('docs/film/cast/maya-sheet.jpg', [r'\bMaya\b'],
                  'Maya, a girl of about 5: warm medium-brown olive skin, rosy freckles, round red-coral glasses, very dark '
                  'brown hair in a ponytail with a teal hair tie and a soft side fringe (a high ponytail unless the '
                  'story gives her a hat), a plum-purple corduroy pinafore dress over a cream-and-coral '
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
        # The place, from docs/film/places/PLACES.md (Sari and Maya's building). Keep the two in step.
        'place': 'Setting (identical on every page, copy it from the LOCATION reference picture): the paved front '
                 'courtyard of a low, warm Mediterranean block of flats, only two storeys, honey-cream limestone render, '
                 'terracotta-tiled roof, teal-green wooden shutters with window boxes of red geraniums. Ground floor, '
                 'left to right: the left corner (a slab path runs round it); a ground-floor terrace balcony raised '
                 'about one metre on a stone base with a dark-green iron railing and, directly behind it, a tall clear '
                 'glass double door into the flat, pots of red geraniums and herbs, a magenta bougainvillea; in the '
                 'centre a round-arched teal-green double door with THREE wide pale stone steps down to the courtyard; '
                 'on the right two shuttered windows (no balcony). Flower beds of lavender, geraniums, daisies and '
                 'marigolds along the foot of the wall. The courtyard: large square warm honey-beige sandstone slabs; a '
                 'dark-green iron lamp post LEFT of the steps; an old olive tree in a round stone bed with a wooden bench '
                 'under it RIGHT of the steps; a low stone front wall with red poppies, daisies and lavender nearest the '
                 'viewer. Every door has steps or a path; the terrace has its glass door; never add floors, balconies, '
                 'doors, shops, cars or signs.',
        'light': 'Light: a hot summer morning with a LOW, warm GOLDEN sun from the left (the same golden light and colour '
                 'as the A04 reference pages), long soft shadows falling to the right, rich warm colour, lush flowers, '
                 'soft depth of field, softly blurred flowers or leaves in the near foreground.',
        # Which location-bible view each page sends (docs/film/places/).
        'view': {1: 'block-establishing.jpg', 2: 'block-drawing-spot.jpg', 3: 'block-establishing.jpg',
                 4: 'block-entrance.jpg', 5: 'block-terrace.jpg', 6: 'block-entrance.jpg', 7: 'block-drawing-spot.jpg',
                 8: 'block-entrance.jpg', 9: 'block-drawing-spot.jpg', 10: 'block-drawing-spot.jpg',
                 11: 'block-establishing.jpg', 12: 'block-terrace.jpg', 13: 'block-entrance.jpg'},
        # Per-page lessons from earlier tries (said in that page's prompt).
        'notes': {
            1: 'Maya is larger and closer, kneeling in the middle distance; her face, hands and the chalk box sit above '
               'the middle of the page.',
            3: 'The chalk sun lies in the UPPER half of the page (a higher camera looking down the courtyard); the '
               'tyre mark is ONE single grey stripe; Maya stands fully inside the picture, not cut by its edge.',
            4: 'The chalk sun with its stripe is visible in the UPPER half, beside Maya. Show her anger only by her face, fists and shoulders and a soft warm-red colour wash in the air behind '
               'her: NO flames, NO fire, NO glow around her body, exactly ONE Maya.',
        },
        # Prop and costume sheets, sent when the character who wears them is on the page.
        'prop_refs': {'core-maya': ['docs/film/props/maya-sunhat-sheet.jpg']},
        'zone_v': 'bottom',
        # What fills the calm half where the words sit (the same on every page of this story).
        'calm': 'warm sandstone paving in soft shadow and softly blurred foreground flowers',
        'props': 'The chalk box: an open small cardboard box of fat coloured chalk sticks.',
        # The prop that changes through the story, page by page (said in every prompt, or the model guesses).
        'stage': {
            1: 'Nothing is drawn on the pavement yet: the slabs are clean.',
            2: 'The chalk sun on the courtyard paving: ONLY a big filled yellow chalk circle with an orange middle, child\'s '
               'chalk strokes. It has NO beams or rays at all (no lines round it), NO face and NO stripe.',
            **{n: 'The chalk sun on the courtyard paving: ONLY a big filled yellow chalk circle with an orange middle. It has NO '
                  'beams or rays at all (no lines round it) and NO face yet. One clear grey scooter-tyre stripe runs straight across it through the middle and '
                  'out beyond its edge.' for n in range(3, 9)},
            9: 'The chalk sun on the courtyard paving: the yellow circle with its orange middle, now with many new chalk beams '
               'all round it (long, short, straight, wiggly, yellow and orange). The grey tyre stripe is clearly '
               'visible and grey: it runs out from the middle like one long grey beam among the yellow ones. No face yet.',
            10: 'The chalk sun: circle, orange middle, many yellow and orange beams, the long grey stripe as one beam. '
                'Its face is being drawn: two round chalk eyes, a wide chalk smile, and big dark chalk sunglasses drawn '
                'over the eyes on the paving.',
            **{n: 'The FINISHED chalk sun: circle with orange middle, many yellow and orange beams, a chalk face with '
                  'big dark chalk sunglasses and a wide smile, and the long grey stripe as its longest beam.'
               for n in range(11, 14)},
        },
        'wear': {
            'core-maya': 'In this story Maya also wears her straw sun hat exactly as on the hat sheet: pale straw, solid '
                         'rounded crown, soft brim, teal ribbon band. Her hair is in a LOW ponytail at the nape; the '
                         'ponytail comes out at the back BELOW the brim. NO hair comes through the crown or the brim. '
                         'Her glasses show under the brim.',
            'core-sari': 'In this story Sari also wears a round teal bike helmet over his curls (curls peek out at the '
                         'edges) and rides a small red two-wheeled kick scooter.',
        },
    },
}

TEMPLATE = """A children's picture-book page, ages 4 to 5. Draw in exactly the look of the reference pictures: a \
feature-film-style 3D cartoon, soft rounded forms, big glossy eyes with catchlights, rosy cheeks, warm natural \
sunlight with soft shadows, saturated but natural colours, gentle depth of field, no outlines. The references: the style sheet and the A04 pages set the look, light and colour only (never copy their people, hill or path); the LOCATION picture is the exact place; the character sheets and the hat sheet are the exact people and costume.

{place}
{light}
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
    'bottom': 'The bottom 45% of the page is a calm, softly lit area ({calm}) with no faces, hands or important details '
              'in it (feet, legs and the lower body may reach into it). Every face, the hands doing the action and the '
              'key part of the chalk drawing sit in the TOP HALF of the page.',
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
            sheets += s.get('prop_refs', {}).get(c['ref'], [])
    # A story may fix where the words sit for its new pictures (B03: always the bottom half, so the faces and the
    # action stay in the top half on a phone). Set story.json's zones to match when those pictures go in.
    zone = ZONE[s.get('zone_v') or page['zone']['v']].format(calm=s.get('calm') or calm_of(page['art']))
    props = ' '.join(x for x in (s.get('stage', {}).get(page['n'], ''), s.get('props', '')) if x)
    note = s.get('notes', {}).get(page['n'])
    art = art + (' ' + note if note else '')
    text = TEMPLATE.format(place=s['place'], light=s.get('light', ''), props=props, cast='\n'.join(lines), art=art, zone=zone)
    view = s.get('view', {}).get(page['n'])
    return text, ([PLACES + view] if view else []) + sheets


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
    for k, p in enumerate(pages):
        if k:
            time.sleep(float(os.environ.get('PACE', '20')))  # the free allowance allows only a few calls a minute
        text, sheets = prompt_for(story_id, p, cast)
        base = os.path.join(out, f"p{p['n']:02d}-t{tries}")
        open(base + '.txt', 'w').write(text + '\n\nAdd-on for this try: ' + os.environ.get('NOTE', '') if os.environ.get('NOTE') else text)
        # Order: location view first (the exact place), then style and golden light, then cast and prop sheets.
        place = [x for x in sheets if x.startswith(PLACES)]
        refs = [os.path.join(ROOT, r) for r in place + STYLE + [x for x in sheets if x not in place]] + extra
        t0 = time.time()
        r = subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'scripts/nanobanana.py'), MODEL, base + '.png', base + '.txt', *refs],
                           env={**os.environ, 'AR': ASPECT}, capture_output=True, text=True)
        msg = (r.stdout + r.stderr).strip().splitlines()
        print(f"page {p['n']} try {tries}: {time.time() - t0:.0f} s, sheets {[os.path.basename(x) for x in sheets]}, {msg[-1][:160] if msg else ''}", flush=True)
        if r.returncode != 0 or not os.path.exists(base + '.png'):
            if any(k in r.stdout for k in ('HTTP 429', 'RESOURCE_EXHAUSTED', 'billing', 'HTTP 403')):
                print('Stopped: the free allowance refused the call (no retry): ' + r.stdout[:400]); sys.exit(2)
            print('Failed: ' + ' | '.join(msg[-3:])[:600])


if __name__ == '__main__':
    main()
