// Draws docs/previews/brand/directions.html: the three brand-mark directions explored on 12 Dec 2026 (A was chosen).
//   node scripts/brand/directions-sheet.mjs docs/previews/brand/directions.html
import { A, B, C, WORD } from './directions-marks.mjs'
import { writeFileSync } from 'node:fs'
const INK = '#12313a', PAPER = '#fff6e6'
const sym = (m, ink = INK, paper = PAPER, size = 64) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}">${m.replaceAll('INK', ink).replaceAll('PAPER', paper)}</svg>`
const word = (h, fill = INK) => `<svg viewBox="30 -790 5244 1040" height="${h}" style="display:block"><path d="${WORD}" fill="${fill}"/></svg>`
const lock = (m, h, ink = INK, paper = PAPER) => `<span style="display:inline-flex;align-items:center;gap:${h * 0.28}px">${sym(m, ink, paper, h * 1.25)}${word(h * 0.8, ink)}</span>`
const row = (name, m, note) => `<section><h2>${name}</h2><p>${note}</p>
<div class="r">${[16, 24, 32, 64, 144].map((s) => sym(m, INK, PAPER, s)).join('')}<span class="dark">${sym(m, '#fff6e6', '#12313a', 64)}</span><span class="tile">${sym(m, INK, PAPER, 44)}</span></div>
<div class="r">${lock(m, 34)}<span class="dark" style="padding:14px 20px">${lock(m, 30, '#fff6e6', '#12313a')}</span></div>
<div class="hdr">${lock(m, 22)}<span class="pill">My library</span></div>
<div class="hdr" dir="rtl">${lock(m, 22)}<span class="pill" style="font-family:serif">مكتبتي</span></div>
</section>`
const html = `<!doctype html><meta charset="utf-8"><title>StoryTime brand mark: three directions</title><style>
body{margin:0;padding:32px;background:${PAPER};color:${INK};font:16px/1.5 Georgia,serif;width:1000px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:28px 0 2px}p{margin:0 0 12px;max-width:70ch;color:#4a6068}
.r{display:flex;align-items:center;gap:22px;margin:10px 0 14px}.dark{background:${INK};border-radius:16px;padding:12px;display:inline-flex}
.tile{background:#fffdf8;border-radius:22%;padding:10px;box-shadow:0 6px 18px -8px rgb(18 49 58/.4);display:inline-flex}
.hdr{display:flex;align-items:center;justify-content:space-between;background:#fffdf8;border-radius:14px;padding:10px 16px;margin:8px 0;width:390px;box-shadow:0 1px 0 rgb(18 49 58/.08)}
.pill{background:${INK};color:${PAPER};border-radius:99px;padding:8px 16px;font-size:15px}
</style><h1>StoryTime brand mark: three directions</h1><p>12 December 2026. Drawn in code, warm palette (ink #12313a, golden light #f5b63f, paper #fff6e6). The word is Literata 600, converted to outlines.</p>
${row('A. Dawn book (chosen)', A, 'An open book with the golden light rising out of it. Calm and bookish; symmetric, so it never needs mirroring.')}
${row('B. Story clock (not chosen)', B, 'A golden clock face whose two hands are the pages of an open book: story + time. Symmetric.')}
${row('C. Turned page (not chosen)', C, 'A book cover with one corner turning to show the light behind it. Directional: the corner would have to mirror in Arabic and Hebrew.')}`
writeFileSync(process.argv[2], html)
