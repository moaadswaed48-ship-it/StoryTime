# Toon look test: story A04 "Slow, Slow, Together" (30 Nov 2026)

**What this is.** One scene (the foot of the green hill: Grandpa points up, Sami looks, a butterfly passes) drawn
in three looks, to choose the house style for StoryTime films. Everything is drawn in code with Blender Cycles on
the CPU: no AI picture or video tools, no downloaded models or textures. The code is `src/studio3d/toon/`; the
rules for every later film are in `docs/film/STYLE-TOON.md`.

**The pick: flat cel** (right-hand column of `variants.jpg`). Reasons:
1. It is the look the brief describes: very saturated colour, toy-like round forms, bold outlines, painted
   patterns, sunny light.
2. It is the fastest: 2.0 to 3.0 seconds of work for a 1280x720 picture, against 4 to 8 seconds for the other
   two and about 30 seconds for the fur in the hedgehog film.
3. It is the steadiest for film: only direct sunlight is computed, so there is no grain in the light and no
   sparkle on shiny surfaces from picture to picture.
4. It is the most our own: plum outlines, violet shadows, dark oval eyes with two catchlights.

Soft clay has the friendliest close-up and would suit a calm bedtime film; glossy plastic looks like a toy shelf
and costs the same as clay. Both stay in the kit as a one-word switch.

## Files

| File | What it shows |
|---|---|
| `variants.jpg` | The three looks side by side: wide, medium, close-up, with measured times |
| `model-sheet.jpg` | A04 cast in the cel look: turnarounds, nine faces, three key poses, small creatures, palette with hex values |
| `cel-wide.jpg`, `cel-medium.jpg`, `cel-close.jpg` | The three cel pictures at full size (1280x720) |
| `times-of-day.jpg` | The same scene in morning, golden evening and night (one preset call each) |
| `motion-test.jpg`, `motion-log.txt` | A 24-picture hop: Sami on twos with squash and stretch, camera push-in and focus pull on every frame |
| `timings.txt` | Every measured time with the machine load |

## Speed (1280x720, 4 CPU cores, no graphics card)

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

## Honest weaknesses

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

## How to redraw

```
B=/home/user/tools/blender-5.2.5-linux-x64/blender
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/scene_a04.py -- --variant cel --shots wide,medium,close --out OUT --repeat 2
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/model_sheet.py -- --out CELLS
nice -n 5 $B -b --factory-startup -P src/studio3d/toon/motion_test.py -- --out MOTION
python3 src/studio3d/toon/sheets.py variants OUT docs/previews/toon/variants.jpg timings.txt
python3 src/studio3d/toon/sheets.py model CELLS docs/previews/toon/model-sheet.jpg
```
