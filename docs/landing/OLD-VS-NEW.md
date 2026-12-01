# The old landing page and the new one, side by side (1 Dec 2026)

**In three lines:** the owner said the first build's landing page "was much better than the empty, depressed landing
page" of the rebuild. He was right: the rebuild's page was a black-and-white word list with no picture at all. The page
has now been rebuilt around his own hero picture, the approved cast and the 3D Sari, keeping the rebuild's honest words,
real sign-up and four languages.

Screenshots (every screen while scrolling, 390 px and 1440 px):
- old build (`origin/laptop/landing-v2`, Arabic): `qa/out/landing-compare/sheet-old-390.jpg`, `sheet-old-1440.jpg`,
  frames in `qa/out/landing-compare/old/`;
- the rebuild before this work (Arabic): `qa/out/landing-compare/sheet-before-390.jpg`, `sheet-before-1440.jpg`,
  frames in `qa/out/landing-compare/before/`;
- the page now (English and Arabic, 390, 768 and 1440 px): `qa/out/landing-compare/sheet-new-<lang>-<width>.jpg`,
  frames in `qa/out/landing-compare/new/`.

How they were taken: the old branch was built in a scratch worktree (`git worktree add`, `npm ci`, `vite build`,
`vite preview`), the rebuild with `npm run build`; both were scrolled by `scripts/qa/landing-shots.mjs` in Chromium.

## 1. What made the old page feel alive

| What | How the old page did it |
|---|---|
| A picture on the first screen | His book-mountain picture filled the whole first screen, with the headline standing in its sky. |
| Depth | The picture, small glass notes and three butterflies were separate layers; each moved a different amount with the pointer or the tilt of a phone. |
| Scroll motion | Scrolling "walked into" the picture: it zoomed, the words lifted away, and a mist rose until the page was plain. Then three picture cards (read, watch, play) were dealt one by one from a fanned deck while the big word beside them changed. Two phone screens rose out of the dark at the end. |
| 3D | Sari stood on a lit stage: he turned with a finger, waved when tapped and ran on a button. |
| Imagery | Almost every screen had a picture: the hero, the three cards, a classroom scene, the book cover, faces of the three characters, app screens. |
| Rhythm | Light and dark sections alternated, with rounded "sheets" sliding over each other; very large headings; few words per screen. |
| Small life | Headings revealed word by word, a ring drew itself, butterflies flapped and wandered. |

What was wrong with it (and is not brought back): it was built around one story's season (autumn leaves, maple, orange
and brown), it had invented prices ("29"), a shelf-like app preview and claims the build could not keep, and it existed
in Arabic and English only. The picture was mirrored for Arabic.

## 2. What made the rebuild's page feel empty

- **No picture anywhere.** Fifteen sections of text in bordered boxes.
- **No colour.** Black, white and grey only (the app's neutral placeholder tokens), so the landing page and the app
  looked the same.
- **No motion and no depth**, except one line graph that drew itself.
- **No characters.** The approved cast and the 3D figures existed in the project but were not on the page.
- **Every section looked alike**: heading, grey sentence, grid of outlined boxes. Nothing told the eye where to rest.

What was good in it, and is kept: the navigation and buttons, real sign-up and plans, honest wording (what is ready and
what is not), four complete languages from typed dictionaries, verified research lines, the legally required
cancellation link, and no paid content in the public page.

## 3. What the page is now

| Section | Brought back from the old build | New or changed |
|---|---|---|
| Hero | His book-mountain picture, the three layers of depth, the butterflies, the walk-into-the-picture scroll and the rising mist | Golden light instead of the grey-green wash; the picture is **not mirrored** for Arabic and Hebrew (it slides aside and melts into the sky); the honest "ready today" line stays beside the headline |
| Friends | The idea of the characters section | A wide family picture of the nine approved cast members (drawn with Nano Banana Pro from the approved sheets) and their nine faces with names in the page's language |
| 3D stage | The Sari model (`sari.glb`) with its acting code: stand, wave, run, turn with a finger, look at the pointer | Golden stage light, no leaves; beside him the code-built 3D figures with their ten movements (kept, owner 30 Nov) |
| Inside a story | The dealt deck of cards driven by the scroll | Four parts (read, listen, watch, do) instead of three; pictures of the approved cast; the real A04 excerpt |
| Values, evidence, steps, ages, passes, questions | Alternating light and dark sheets, big headings, rising reveals | The rebuild's honest words, unchanged except the four story examples, whose names were updated to the recast stories (Sari, Maya, Lulu) |
| The way in | A dark closing section with one action | No app screenshots (the shelf stays inside the app) and no new claims |

Not brought back: the autumn pictures and leaves, the brown and maple colours, the glass panels, the film trailer,
the app screenshots, the invented prices, the game.

## 4. Which hero picture, and why

Three files exist on the old branch:
- `assets-src/reference-ui.jpg`: **the owner's original**: the stack of old books on a mossy peak with butterflies. It
  cannot be put on the page as it is, because another product's page is printed into it ("TerraGrip", "Stronger Grip
  for Bigger Journeys", buttons and labels).
- `assets-src/hero.jpg`: **his modified one**: a valley view with the books pushed to the right edge. Not used.
- `assets-src/landing/hero-plate.jpg` (published as `public/landing/hero.webp`): the same original picture without the
  other product's words: same peak, same books, same butterflies.

**Used: the clean plate of the original** (`src/features/landing/assets/hero.webp`, copied byte for byte from the old
branch), because it is the original picture and the only copy of it without someone else's product text. Note for the
owner (old audit, R3): the plate was made with Google's Nano Banana Pro from a MotionSites-style mock-up; commercial-use
terms are to be checked before launch, as CLAUDE.md rule 1 says for all AI pictures.

## 5. Rest states (CLAUDE.md rule 8)

- **Reduced motion, a short screen, or no script:** nothing is pinned or hidden. The hero is one still screen, the four
  parts stand side by side with all their words, every block is in place, the butterflies do not flap, Sari stands
  still and moves only when a button is pressed.
- **No WebGL:** Sari's approved picture stands on the stage; the code-built figures show pre-drawn pictures.
- The 3D code (three.js) loads only when the stage comes near the screen.
