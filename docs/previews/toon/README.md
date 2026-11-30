# Toon look previews: story A04 "Slow, Slow, Together" (30 Nov 2026)

Everything here is drawn in code with Blender Cycles on the CPU: no AI picture or video tools, no downloaded
models or textures. The code is `src/studio3d/toon/`; the rules for every later film are in
`docs/film/STYLE-TOON.md`.

## The default look: storybook (added 30 Nov 2026, afternoon)

The owner chose his target with a picture (`docs/film/reference/owner-style-30nov.jpg`): a feature-film style 3D
cartoon. The storybook look is our answer to it: soft rounded forms, no outlines, big glossy eyes with an iris and
two catchlights, rosy cheeks, soft warm skin, cloth with a faint weave, a warm afternoon sun with soft shadows
and a cool sky fill, a garden full of flowers and leaves, tiled-roof houses, flowers blurred close to the lens.
The reference is a style target only; nothing of it is used.

**Start with `storybook-vs-reference.jpg`:** the owner's picture next to ours.

| File | What it shows |
|---|---|
| `storybook-vs-reference.jpg` | The owner's reference next to our upright picture, then our wide, medium and close-up pictures |
| `storybook-hero.jpg` | Sami and Grandpa hand in hand on the garden path, upright (720x1280), framed like the reference |
| `storybook-wide.jpg`, `storybook-medium.jpg`, `storybook-close.jpg` | The same three A04 pictures as the first test, in the new look (1280x720, the film setting) |
| `model-sheet-storybook.jpg` | The A04 cast in the new look: turnarounds, nine faces, the eyes looking five ways, key poses, small creatures, palette |
| `storybook-times-of-day.jpg` | Morning, afternoon (the default), golden hour and night: one call each (small test pictures) |
| `timings-storybook.txt` | Every measured time with the machine load, and the flicker test |

### Speed (1280x720, 4 CPU cores, no graphics card)

The machine was shared with two other helpers the whole time (load 5 to 15; 4 means all cores busy). Each picture
has two numbers: seconds on the clock, and seconds of pure work (processor time divided by 4).

| Setting | Pure work per picture | On the clock |
|---|---|---|
| 4 samples (draft, bulk) | 3.5 to 5.7 s | 7.5 to 12.3 s at load 8 to 9 |
| **5 samples (the film setting)** | **4.1 to 6.6 s** (wide 4.1 to 5.1, medium 5.5 to 5.9, close 6.4 to 6.6) | 8.1 to 11.1 s at load 5 to 6.5; 12.6 to 17.2 s at load 7 to 10; up to 24.5 s at load 12 |
| 8 samples (a hero still) | 6.5 to 9.9 s | 13.6 to 22.7 s at load 7 to 9 |

**Target of under 10 seconds on the clock:** met by the wide, medium and upright pictures when the load was 5 to
6.5 (8.1 to 9.5 s); the close-up took 11.1 s even then; missed (12 to 25 s) whenever the other helpers were
busier. The time on a quiet machine was not measured; in pure work every picture is under 7 s. The look costs
about twice the flat cel look.

**Flicker between two neighbouring pictures of a moving shot** (medium shot, slow push-in, against a clean pair
at 48 samples): smooth surfaces are steady (sky 0.03, wall 0.3, hill 0.5, path 0.7 levels out of 255). The
flower beds shimmer slightly (7.6 levels on average inside the bed), and so do the edges of the eyes. Tested at
4, 6 and 8 samples in one shot; not at 5; before the last small tweaks.

### The honest gap to the reference

Close in feeling: the light, the colour, the eyes, the garden, the depth. Not yet at its level: the figures.

1. Bodies are still simple toys: hose arms and legs without elbows or knees, mitten hands, bean feet. This is
   the biggest gap; tall thin Grandpa shows it most.
2. Heads are near-perfect balls with parts stuck on: no sculpted cheeks, lips, chin, eye sockets or eyelids.
3. Clothes are painted on the body (with a hem, collar and cuffs): no folds, no dress that hangs.
4. Hair is one soft mass with grooves, not locks with loose strands.
5. Light is one sun plus painted fill: no true bounced light, no leaf-dappled sun patches.
6. Surfaces and plants are plainer: simple grain, painted roof tiles, leaves without veins, four flower types.
7. The reference is a little richer and more golden in colour.
8. 1280x720 at 5 samples: fine flower detail shimmers slightly when the camera moves.
9. No storybook animal and no girl character exist yet.
10. Stills only: nothing has been animated in this look. Night, morning and golden hour were checked in one or
    two small pictures each.
11. The model sheet's paper comes out grey-beige instead of cream in this look.
12. Only the art director has looked at these pictures; no fresh reviewer yet.

What would close the most distance next: a body kit with elbows, knees, real hands and a separate garment
layer; then a sculpted head with cheeks, lids and lips; then leaf-dappled light.

### How to redraw

```
B=/home/user/tools/blender-5.2.5-linux-x64/blender
T=src/studio3d/toon
nice -n 5 $B -b --factory-startup -P $T/scene_a04.py -- --variant storybook --shots wide,medium,close --out OUT --repeat 1
nice -n 5 $B -b --factory-startup -P $T/scene_a04.py -- --variant storybook --shots hero --res 720x1280 --out OUT --repeat 1
nice -n 5 $B -b --factory-startup -P $T/model_sheet.py -- --variant storybook --out CELLS
python3 $T/sheets.py model CELLS docs/previews/toon/model-sheet-storybook.jpg storybook
python3 $T/sheets.py compare docs/film/reference/owner-style-30nov.jpg OUT/a04_storybook_hero.png \
    OUT/a04_storybook_wide.png OUT/a04_storybook_medium.png OUT/a04_storybook_close.png docs/previews/toon/storybook-vs-reference.jpg
```
Other times of day: add `--time morning`, `--time golden` or `--time night`. A draft: add `--samples 4`.

---

## The earlier test: three paint-box looks (30 Nov 2026, morning)

Kept for the record. These looks stay in the kit as one-word switches (`--variant cel`, `clay`, `plastic`).

**What this is.** One scene (the foot of the green hill: Grandpa points up, Sami looks, a butterfly passes) drawn
in three looks, to choose the house style for StoryTime films. Everything is drawn in code with Blender Cycles on
the CPU: no AI picture or video tools, no downloaded models or textures. The code is `src/studio3d/toon/`; the
rules for every later film are in `docs/film/STYLE-TOON.md`.

**The pick at the time: flat cel** (right-hand column of `variants.jpg`). It was replaced as the default by the storybook look above. Reasons it was picked:
1. It is the look the brief describes: very saturated colour, toy-like round forms, bold outlines, painted
   patterns, sunny light.
2. It is the fastest: 2.0 to 3.0 seconds of work for a 1280x720 picture, against 4 to 8 seconds for the other
   two and about 30 seconds for the fur in the hedgehog film.
3. It is the steadiest for film: only direct sunlight is computed, so there is no grain in the light and no
   sparkle on shiny surfaces from picture to picture.
4. It is the most our own: plum outlines, violet shadows, dark oval eyes with two catchlights.

Soft clay has the friendliest close-up and would suit a calm bedtime film; glossy plastic looks like a toy shelf
and costs the same as clay. Both stay in the kit as a one-word switch.

### Files

| File | What it shows |
|---|---|
| `variants.jpg` | The three looks side by side: wide, medium, close-up, with measured times |
| `model-sheet.jpg` | A04 cast in the cel look: turnarounds, nine faces, three key poses, small creatures, palette with hex values |
| `cel-wide.jpg`, `cel-medium.jpg`, `cel-close.jpg` | The three cel pictures at full size (1280x720) |
| `times-of-day.jpg` | The same scene in morning, golden evening and night (one preset call each) |
| `motion-test.jpg`, `motion-log.txt` | A 24-picture hop: Sami on twos with squash and stretch, camera push-in and focus pull on every frame |
| `timings.txt` | Every measured time with the machine load |

### Speed of the paint-box looks

The machine was shared with other helpers the whole time (load between 2 and 10; 4 means all cores busy), so
each picture has two numbers: seconds on the clock, and seconds of pure work (processor time divided by 4).
Every picture was timed three times, in two separate sessions.

| Look | Pure work | On the clock at load 2 to 5 | On the clock at load 5 to 10 |
|---|---|---|---|
| Flat cel, 3 samples | 2.0 to 3.0 s | 2.8 to 3.7 s | 3.9 to 5.7 s |
| Soft clay, 6 samples | 4.9 to 7.8 s | 5.3 to 10.8 s | 9.9 to 14.6 s |
| Glossy plastic, 6 samples | 4.2 to 6.6 s | 8.0 to 15.3 s | 6.1 to 12.8 s |

**Target of 1 to 3 seconds:** met by the cel look in pure work, at the top of the range (wide 2.0 to 2.3 s,
medium and close 2.7 to 3.0 s). Not met on the clock while other helpers were busy on the machine. Not met by
clay or plastic. What would bring cel safely under 3 s on the clock: an idle machine; or 2 samples instead of 3
(measured 1.5 to 2.0 s; looked almost the same in stills, not yet tested in motion); or drawing locked-camera
shots once per held drawing, since characters change only 12 times a second.

### Honest weaknesses of the paint-box looks

1. These are stills plus one 24-picture hop. No walk, no talking mouth, no full shot has been animated yet.
2. Outlines are bold, but at 3 samples the edges of blurred things look slightly sketchy; very soft blur is
   grainy (see the first pictures of the motion test). Six samples cures both at twice the cost.
3. The eyes cannot glance sideways: the dark-oval design has no pupil. Looks are acted with the head.
4. Hands are mittens (one pointing finger exists). Fine finger acting would need a new hand.
5. Sami's side view reads darker than his other views.
6. Grandpa's mouth sits on his beard rather than above it; he has a small added moustache.
7. Golden evening and night were checked in two pictures each, not tuned shot by shot.
8. The clay and plastic looks were tuned less than cel.
9. Only the art director has looked at these pictures; no fresh reviewer yet.
10. The whole-film time (a little over 3 hours for a 160-second film) is an estimate from these stills, not a run.

### How to redraw the paint-box looks

```
B=/home/user/tools/blender-5.2.5-linux-x64/blender
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/scene_a04.py -- --variant cel --shots wide,medium,close --out OUT --repeat 2
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/model_sheet.py -- --out CELLS
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/motion_test.py -- --out MOTION
python3 src/studio3d/toon/sheets.py variants OUT docs/previews/toon/variants.jpg timings.txt
python3 src/studio3d/toon/sheets.py model CELLS docs/previews/toon/model-sheet.jpg
```
