# StoryTime brand mark: three directions and the choice (12 December 2026)

Open `directions.png` (or `directions.html`) to see all three at 16, 24, 32, 64 and 144 px, on paper and on ink, as
a home-screen tile, and in a 390 px header in English and in Arabic.

**The brief.** Calm, bookish and friendly; no clip-art, no gradients, no emoji. It must not belong to one story
(project rule 2). The name stays "StoryTime" in Latin letters in all four languages, so the symbol and the spacing
must sit well in a right-to-left header. Drawn in code, in the site's warm palette: ink `#12313a`, golden light
`#f5b63f`, paper `#fff6e6`.

## A. Dawn book (chosen)
An open book with the golden light rising out of it.
- **Why it won.** It reads at once, even at 16 px: a book and a sun. It says both halves of the name (a story; a time
  of day, morning or bedtime light). It uses the two things the whole site is already made of: books and the warm
  golden light of the approved pictures. It is symmetric, so it is never mirrored for Arabic or Hebrew; only the
  order of symbol and word follows the reading direction. Two flat colours; it works in one colour and on dark.
- **Its weakness.** A book with a sun is a familiar idea. The proportions and the single clean cut of the spine are
  what make it ours; it is quiet rather than surprising.

## B. Story clock (not chosen)
A golden clock face whose two hands are the pages of an open book.
- **For.** The most original idea: "story" and "time" in one sign.
- **Against.** At small sizes the two hands read as a sprout or a bird, not a book, and the clock marks vanish. It
  needs explaining, and a mark for the parents of small children should not.

## C. Turned page (not chosen)
A book cover with one corner turning to show the light behind it.
- **For.** A strong, simple tile for a home-screen icon.
- **Against.** It looks like the "document" icon of an office program. The turning corner has a direction, so it
  would have to be mirrored for Arabic and Hebrew: two marks instead of one.

## The word-mark
"StoryTime" set in Literata 600 (the site's Latin book face, OFL-1.1) and converted to one outline
(`scripts/brand/wordmark.py`), so the name looks the same everywhere and never waits for a font. One colour (ink).

## Where the mark lives
- Shapes: `src/ui/brand-mark.ts`; components: `src/ui/Brand.tsx` (`BrandSymbol`, `BrandWordmark`, `BrandLockup`).
- Icons, web manifests and share pictures: `public/brand/`, drawn by `scripts/brand/build-icons.mjs`.
- Used in the public header, the app header, the classroom bar, the language picker, both not-found pages, the
  purchase slip and (as text and two coloured boxes, because email apps block pictures) every email.
- Clear space: at least half the symbol's width on every side. Smallest size: 16 px for the symbol alone, 20 px tall
  for symbol and word together. Never recolour the sun, stretch the word, or put the mark on a busy picture.
- Redraw this sheet: `node scripts/brand/directions-sheet.mjs docs/previews/brand/directions.html`.
