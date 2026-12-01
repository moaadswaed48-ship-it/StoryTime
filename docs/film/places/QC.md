# Picture QC: the check every book page passes

Every page gets two passes: (1) the picture lead's own look, (2) a separate checker (a Haiku helper) that is given
ONLY the page picture, this checklist and the references, and must list every problem it sees. A page ships only when
both passes find no "fail". A page that still fails after 4 tries is listed in the report and in docs/HANDOFF.md.

Each item is marked **pass**, **fail** (must redraw) or **minor** (ships, but is written down).

## The checklist
1. **Architecture makes sense.** Every balcony or terrace has a door into the building behind it. Every door has
   steps or a path. Nothing floats, no wall without a way in, no stairs to nowhere, no window or door cut in half by
   another element, no impossible perspective.
2. **Same place as the location bible** (`docs/film/places/PLACES.md` and its pictures). Same building (two storeys,
   honey-cream walls, terracotta roof, teal-green shutters and door), same order left to right (corner, terrace with
   glass door, arched entrance with three steps, Maya's windows), lamp post left of the steps, olive tree and bench
   right, warm sandstone slabs. No extra floors, balconies, doors, shops, cars, signs.
3. **Faces and clothes match the cast sheets** (`docs/film/cast/`). Maya: round red-coral glasses, dark hair, striped
   cream-and-coral top, plum pinafore, teal leggings, white sneakers with coral laces. Sari: tight dark-chestnut curls,
   freckles, mustard knitted hoodie, dark teal jeans with rolled cuffs, red sneakers, teal helmet in B03. Baba Karim:
   short black hair, short beard, sky-blue striped shirt with rolled sleeves, grey trousers.
4. **The hat rule** (`docs/film/props/maya-sunhat-sheet.jpg`). Maya's straw hat has a solid crown; her ponytail is low
   and comes out at the back BELOW the brim; no hair through the crown or brim; glasses visible under the brim.
5. **Hands and fingers.** Five fingers per hand (or fewer visible for a natural reason), no fused, extra or missing
   fingers, no hand growing from the wrong place, chalk held sensibly.
6. **No duplicated people** and no extra people. Each named character exactly once; nobody in windows or far away.
7. **No text.** No letters, numbers, signs, logos or labels anywhere (chalk drawings included).
8. **The story stage of the props.** The chalk sun looks exactly as it should on this page (see the page's stage
   line in `scripts/book-pages.py`): clean paving on page 1; plain circle, no beams, no stripe on page 2; one grey
   tyre stripe straight through the middle on pages 3-8, no beams, no face; beams on 9; face and sunglasses being
   drawn on 10; finished sun with sunglasses on 11-13. The chalk box, scooter and helmet are where the story says.
9. **Light matches the golden reference** (`docs/film/reference/approved-look-30nov/a04-p*.jpg`): warm, low golden
   sun from the left, long soft shadows, rich saturated but natural colour, lush flowers, soft depth of field with
   blurred foreground flowers or leaves. Flat, grey, midday or washed-out light is a fail.
10. **Important art in the top half.** On a phone the words cover up to the bottom half of the page. Every face, the
    hands doing the action and the chalk sun's key part sit in the top half (top 55% at most), inside the middle
    two-thirds of the width. The bottom half is calm: paving, blurred foreground flowers.

## How the second pass is run
The checker is started fresh (model Haiku) with only: the page picture, this file, the reference pictures for that
page (location view, cast sheets, hat sheet, golden reference) and the page's one-line description and prop stage.
It answers item by item with pass / fail / minor and a sentence, then lists every other problem it sees.
