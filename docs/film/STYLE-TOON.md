# StoryTime toon look: the style bible for films drawn in code

Draft for the owner's approval, 30 Nov 2026. Made with the kit in `src/studio3d/toon/` (Blender 5.2.5, Cycles on
the CPU, no AI picture or video tools, no downloaded models or textures). Pictures: `docs/previews/toon/`.

**The pick: the flat cel look.** It is the boldest and cleanest of the three looks tested, and the fastest: about
2 to 3 seconds of work for one 1280x720 picture, against about 30 seconds for the fur in the hedgehog film.
The other two looks (soft clay, glossy plastic toy) stay in the kit as one-word switches; they cost two to three
times as much (section 11).

Words used here: a **drawing** is one pose of a character; a **picture** (frame) is one of the 24 images in a second.

---

## 1. The look in one paragraph

A sunny storybook world of rounded toys. Every surface is one saturated flat colour with, at most, one simple
painted pattern (spots, stripes, speckle, wood grain, patches). Light falls in three flat steps: light, half-tone,
shadow. Shadows are violet-blue, never grey or black. Everything that matters has a bold dark-plum outline. The
lens is at a child's eye height, the subject is crisp and the far background melts into soft colour. Characters
move in snappy held drawings, twelve a second, and bounce.

**What we took, and what we did not.** The owner's reference is the general feel of a loud, cheerful cartoon:
strong colour, toy-like round forms, clean outlines, painted patterns instead of realism, sunny light, bouncy
motion. Those are general qualities. Nothing else is taken: no character, face, place, prop, colour scheme,
lettering or logo from any existing show. No underwater world, no sea life, no flower-shaped sky marks, no square
or porous characters. If a picture could be mistaken for a frame of someone else's show, it is wrong.

**What makes it ours** (keep all six in every film):
1. Outline ink is dark plum `#2A1838`, not black.
2. Shadows are a violet tint over the local colour (`#A79FE6` in the morning).
3. Eyes are tall dark ovals with two white catchlights: no eye whites, no iris ring.
4. Cheeks carry a soft painted blush disc.
5. Hills and ground are painted in layered bands with dash marks, not blades of grass.
6. Lit colours are exactly the hex values of the cast files; the art does not drift from the data.

---

## 2. Shapes and proportions

Everything is built from balls, beans (turned profiles), soft hoses and rounded boxes. No sharp corners, no thin
spikes, no fur, no hair strands, no blades of grass.

| Figure | Height | Heads tall | Notes |
|---|---|---|---|
| Toddler (Sami) | 0.90 m | 2.6 | head 37 cm wide; round tummy; arms 23 cm; legs short |
| Elder (Grandpa) | 1.80 m | 4.7 | head 34 cm wide; narrow body, broad round shoulders, long legs; leans 5 degrees |
| Child 5 to 8 (rule, not yet built) | 1.15 to 1.30 m | 3 to 3.5 | |
| Adult (rule, not yet built) | 1.60 to 1.75 m | 4 to 4.5 | |

The cast files give realistic head counts (3.5 and 6). The toon look makes heads bigger on purpose; the height
ratio between characters is kept exactly (Grandpa is twice Sami).

- **Head:** a slightly wide ball. Ears are small half-balls. Hair is one lumpy mass of balls (curls, a cap, a
  beard); a recognition mark is allowed (Sami's forehead curl).
- **Body:** one bean. Clothes are painted on it (a colour split at the waist), with raised trims: collar, cuffs,
  sleeve hems.
- **Arms and legs:** soft hoses without elbows or knees. They curve; they may stretch up to about 30 percent to
  reach something (holding hands), never more.
- **Hands:** mittens: a ball and a thumb. One pointing finger may appear for a pointing pose (`r_point=True`).
- **Feet:** beans with a darker sole. Sandal straps and similar details are painted stripes.
- **Props and sets:** chunky, slightly crooked, fat edges. A fence plank is 20 cm wide; a flower is six round
  petals; a grass tuft is five fat curved spikes.

### Faces (the part that must never be creepy)

- **Eyes:** dark ovals, taller than wide, sunk into the head, a third of the way below its middle, about 44
  degrees apart. Two catchlights each, the big one upper left, the small one lower right, the same in both eyes.
  A toddler's eye is 6.8 cm wide on a 37 cm head; an elder's is 4.2 cm.
- **Closed eyes:** an arch (laughing) or a bowl (resting). Never half-open lids.
- **Mouth:** a line (smile, calm, a small worry) or a small dark shape with a pink tongue (happy, "o"). Never
  teeth, lips, gums or a throat.
- **Brows:** short soft bars that move up, down and tilt.
- **Nose:** one small ball a shade darker than the skin.
- **Blush:** one flat disc on each cheek. It is painted on and does not go muddy in shadow.
- **Skin:** flat colour in three steps like everything else. No pores, wrinkles, veins or shine. Age is shown by
  shape (white beard, brows, glasses, stoop), not by skin detail.
- **Faces change by swapping whole parts,** like a toy with spare faces: `set_face(eyes=..., mouth=..., brows=...)`.
  This suits drawings held on twos and can never produce an in-between grimace.

Model sheet for A04: `docs/previews/toon/model-sheet.jpg` (turnarounds, nine faces, three key poses, the small
creatures, palette with hex values). **Added** to the cast file, and marked so: Sami's forehead curl and blush;
Grandpa's small moustache, blush, cream collar and cuffs, the knit lines of his jumper, and the dark rubber stick tip.

---

## 3. Palette

Local colours (what a thing is) are written once, as hex, and are what shows in full light. The time of day
changes only the light, the shadow tint, the sky and the haze. Characters keep the hex values of their cast file.

### World colours (all times of day)

| Thing | Colour | Pattern colour |
|---|---|---|
| Grass | `#4FCF52` | dash marks `#2FAE4B` |
| Hill bands, low to top | `#34B862`, `#5FD35A`, `#A5E85A` | |
| Path | `#FFC56B` | pebbles `#F2A44C` |
| Fence wood | `#FFB24D` | grain `#E88A2E` |
| Tree trunk | `#B0683C` | grain `#8A4A28` |
| Tree and bush leaf | `#22B05C`, `#2FBF5F` | light spots `#7FE05E`, `#8BE870` |
| Rock | `#C9B79A` | patches `#E9B65C` |
| Anemone | `#F23A3A`, centre `#2A1A2A`, stem `#2FA34F` | |
| Butterfly | `#FFD92E`, dots `#FF8A1F` | |
| Ladybird | `#E8281E`, spots and head `#1C1418` | |
| Bee | `#F8B62A`, bands `#3A2A1E`, wings `#EAF8FF` | |
| Cloud | `#FFFFFF` | |

Rules: at most five strong hues in one picture; the characters' clothes own the purest ones, so sets stay one
step calmer behind them. Red is saved for the thing the story is about (here the anemones and the ladybird).
A sky-blue shirt is never staged against bare sky.

### Per time of day (`presets.TIMES`)

| | Morning | Golden evening | Night |
|---|---|---|---|
| Sky top / middle / horizon | `#1F8FEE` / `#63C2F7` / `#D3F3FF` | `#3F7FE0` / `#FFB46A` / `#FFE08A` | `#0B1550` / `#1F3A9A` / `#4A6FD0`, stars |
| Sun height, direction | 30 degrees up, from front left | 14 degrees, from the left side | moon 48 degrees, from front right |
| Light colour | `#FFFFFF` | `#FFD08A` | `#9FC2FF` |
| Shadow tint | `#A79FE6` | `#8A4F9A` | `#2A3AA0` |
| Rim | `#FFF3C4` | `#FFB04A` | `#BFE0FF` |
| Haze (far things fade to) | `#BFE9FF` | `#FFC98A` | `#2B4BB0` |
| Outline ink | `#2A1838` | `#3A1430` | `#0C0A2E` |

The same scene in all three: `docs/previews/toon/times-of-day.jpg`.

---

## 4. Materials

One call makes every material: `materials.make(name, "#hex", pattern=..., gloss=...)`.

**How the cel look is lit** (measured: a white floor written as `#F7ECD9` reads 247, 236, 217 in the picture):
- **Light:** the written colour. Covers the form up to about 73 degrees away from the sun.
- **Half-tone:** from there to the edge of the form: 38 percent of the way from shadow to light.
- **Shadow:** the written colour multiplied by the shadow tint. Cast shadows are the same colour.
- **Rim:** a thin lighter edge on the side away from the key light. Keep it subtle.
- **Highlight** (`gloss` above 0): one small white hot spot, only for things that are shiny in life: shoes,
  glasses, beetles.
- Only direct sunlight is computed, with no bounced light. That is why it is fast and the light itself is never
  grainy (only strong lens blur can be: section 12).

**Painted patterns** (each is one extra colour with crisp edges; at most two patterns on one surface):

| Pattern | Use |
|---|---|
| `spots` | leaf dots, toadstools, dresses, ground dash marks (stretched) |
| `stripes` | sandal straps, bee bands, knit lines, awnings |
| `speckle` (mixed small dots) | pebbles on a path, freckles, bread, bush leaves |
| `grain` | fences, trunks, sticks, doors, floorboards |
| `patches` | rocks, cows, puddles of colour |
| `bricks` | walls, paths |
| `split`, `band` | shirt and shorts on one body, hill bands, hems, belts, ladybird's centre line |

Patterns live in the object's own space, so they squash and stretch with it.

**Flat, unlit parts** (`materials.flat`): eye darks, catchlights, mouth insides, tongue, blush, brows, butterfly
wings. They are small and must read at once.

**The other two looks** (`materials.set_variant("clay")` or `"plastic"`, nothing else changes):
- *Soft clay:* matte, faintly lumpy, soft shadows. The friendliest close-ups. Good for a calm bedtime film.
- *Glossy plastic toy:* shiny coat and sharp highlights. Looks like a toy shelf; highlights on dark curls look
  like berries, and reflections would sparkle from picture to picture at these low sample counts.

---

## 5. Outline

Method: each object wears a slightly larger shell of itself, painted with ink that is see-through from the front,
so only its far side shows as a line (`outline.add`). It is drawn in the same pass as the picture, blurs with the
lens and cannot flicker. Freestyle (Blender's line drawer) was started once and produced no lines without more
set-up; it needs a second pass per picture, so it was not pursued.

Line weight in pixels at 1280 wide, set per shot by `outline.fit(scene, camera, scale)`:

| Role | Pixels | Used for |
|---|---|---|
| `body` | 4.6 | heads, bodies, limbs, hair |
| `prop` | 3.8 | sticks, flowers held or featured |
| `set` | 3.4 | trees, fences, rocks, bushes |
| `detail` | 2.8 | noses, ears, cuffs, fingers, small creatures |
| `far` | 2.2 | things beyond about 30 m |

Scale by shot: wide 0.9, medium 1.0, close 1.3. No outline on: ground, hills, paths, clouds, eyes, mouths, brows,
blush. A line must stay crisp, so the subject is always inside the sharp zone (section 7); only background and
foreground lines may blur.

---

## 6. Light rigs

`presets.apply(scene, "morning" | "golden" | "night")` builds the sky, one sun or moon, and the shared colours.
`presets.studio(scene)` is the plain paper stage for model sheets.

- One key light only. A second lamp is allowed when it is in the story (a window, a lantern): it lights in true
  colour because of how the bands are built.
- The key comes from the front left or front right of the camera, never from behind it and never from straight
  above. Faces are staged toward the key.
- **Nothing throws a shadow across a face:** hair, brows, glasses and small flying creatures cast no shadows
  (already set in the kit). Bodies, props and sets do.
- Morning has long soft-coloured shadows; golden evening has very long ones and a warm rim; night is blue with
  stars; faces must stay readable (check each night shot by eye).
- Far things fade toward the haze colour from 9 m outward (morning). This is the cheap depth the owner liked.

---

## 7. Camera and lens rules

The camera is the only thing that moves on all 24 pictures a second.

| Shot (`camera.SHOTS`) | Lens | Use |
|---|---|---|
| `wide` | 32 mm, f/2.8 | the place and whole figures; put one soft flower or leaf close to the lens |
| `medium` | 50 mm | two figures, or one figure knee-up |
| `close` | 85 mm | a face, a hand, a small creature |
| `macro` | 100 mm | a ladybird on a leaf |

- **Height:** the lens sits at the eye height of the smallest character in the shot, or lower (0.6 m in the test
  scene). Never above an adult's head. Tilt up, not down.
- **Focus:** `camera.focus_on(cam, point, depth)` focuses on the subject and opens the lens only as far as keeps
  the whole subject crisp (so its outline stays clean) while the background still melts. Do not set a wide-open
  lens by hand on a close-up: the first test did, and the outline of the head dissolved.
- **Depth recipe:** something soft close to the lens, the crisp subject, a soft far layer, then haze and sky.
- **Focus pull:** `camera.focus_pull(cam, [(frame, target), ...])`, 12 to 36 pictures long, eased.
- **Moves:** slow push-ins, slow pans, one fast pan at most per film for ages 2 to 3. No handheld shake, no
  crash zooms, no tilted horizons. A locked camera is the default (and costs half: section 11).
- **Framing:** one subject, one idea. The head never sits in front of a busy shape (move the tree, not the
  actor). Keep the calm area the story file asks for (captions).

---

## 8. Motion rules

- **On twos:** characters, creatures and props change 12 times a second; each drawing is held for two pictures.
  `rig.animate_on_twos(scene, fn)` calls your posing code with the held frame (1, 1, 3, 3, 5, ...);
  `rig.hold_on_twos(objects, start, end)` turns ordinary keyframes into held ones. Never pass a camera.
  Checked in `docs/previews/toon/motion-log.txt`: character values repeat in pairs, camera values change every frame.
- **Pose to pose:** go from one clear pose to the next in 2 to 4 drawings, then hold. Use `rig.overshoot` so a
  move goes a little past its target and settles. No floating, no even in-between drift.
- **Squash and stretch:** `rig.squash(root, amount)` keeps the volume. Limits: people 0.7 to 1.25; small
  creatures and balls 0.6 to 1.4; never a head on its own. `rig.bounce_curve` gives one hop: crouch, stretch up,
  round at the top, stretch down, squash on landing, one small settle. The same curve drives a head bob, a
  flower popping up or a ladybird landing.
- **Holds are alive:** on a long hold, change one small thing every 8 to 12 pictures (a blink to closed arcs for
  2 pictures, a brow, the butterfly).
- **One thing moves at a time** for ages 2 to 3 (the A04 film notes ask for this): first the light, then the walk.
- **Faces:** swap parts on a drawing change, never between. A blink is closed arcs for one drawing.
- **Walks:** feet plant and stay planted; Grandpa's stick lands one drawing before his foot.
- **No motion blur.** Speed is shown by stretch, by held smear poses and by the camera.

---

## 9. What never to do

1. No AI picture or video tools, no downloaded models, textures or photos (project rule 1).
2. No copying of any existing show: characters, places, props, palettes as a whole, lettering, logos. Nothing
   underwater or sea-themed as a house look.
3. No realistic skin, teeth, lips, eye whites with small pupils, half-open lids, glowing eyes, or empty stares.
4. No fur, hair strands, blades of grass, cloth simulation, water simulation, smoke: they cost 10 times more and
   are the opposite of the look. Paint a pattern or build a chunky shape instead.
5. No black or grey shadows, no pure black outline, no brown-grey "realistic" palettes, no fog that greys colours.
6. No shadow across a face; no head staged against a busy shape; no key light from behind the camera.
7. No wide-open lens on a subject (the outline dissolves); no blur on the thing the child should look at.
8. No camera on twos; no characters on ones; no motion blur; no handheld shake.
9. No season, place or character of one story used as the brand look (project rule 2). No old autumn look.
10. No writing on clothes or sets (four languages), no religious or national symbols, no head coverings added.
11. No frightening faces or poses; a worry is a small brow tilt, never fear.
12. No claim in a film or on the site that is not true of the build.

---

## 10. How to call the kit

```python
import sys; sys.path.insert(0, "/home/user/StoryTime/src/studio3d")
from toon import core, materials, outline, presets, shapes, props, characters, camera, rig

sc = core.reset_scene()
materials.set_variant("cel")                      # or "clay", "plastic"
presets.apply(sc, "morning", "cel")               # or "golden", "night"
props.land(lambda x, y: 0.0, presets.ground_colours("morning"))
sami = characters.Character(characters.SAMI, loc=(0, 0, 0), facing=-30)
sami.set_pose(head=(-10, 20, 0), l_hand=(0.2, 0.0, 0.6))
sami.set_face(eyes="open", mouth="o", brows=0.9, wide=1.06)
cam = camera.make(sc, "cam", "close", pos=(-0.3, -2.3, 0.8), look_at=(0, -0.2, 0.75))
camera.focus_on(cam, (0, -0.2, 0.73), depth=0.42)
core.setup_render(sc, "cel")                      # 1280x720, 3 samples
outline.fit(sc, cam, scale=1.3)                   # after the camera is placed
seconds = core.render_still(sc, "/some/folder/picture.png")
```

Run: `nice -n 5 /home/user/tools/blender-5.2.5-linux-x64/blender -b --factory-startup -P your_script.py -- args`

| File in `src/studio3d/toon/` | What it gives |
|---|---|
| `core.py` | scene reset, hex colours, render settings per look, `render_still` |
| `materials.py` | `make` (three looks, patterns), `flat`, `ink`, the shared time-of-day colours |
| `outline.py` | `add`, `fit`, the line weights |
| `presets.py` | `apply` for morning, golden, night; `studio`; ground colours |
| `shapes.py` | ball, bean (`lathe`), hose (`tube`, `retube`), ring, rounded box, ball cluster, sheet |
| `characters.py` | `Character` with `set_pose` and `set_face`; the A04 cast (`SAMI`, `GRANDPA`) |
| `props.py` | land with painted bands, path, tree, bush, fence, rock, cloud, anemone, tuft, leaf, butterfly, ladybird, bee |
| `camera.py` | `make`, `focus_on`, `focus_pull`, `move`, `make_ortho` |
| `rig.py` | `animate_on_twos`, `hold_on_twos`, `squash`, `bounce_curve`, `key_bounce`, `overshoot` |
| `scene_a04.py` | the test scene and its three shots, with timing output |
| `model_sheet.py`, `sheets.py` | draws and lays out the model sheet and the comparison sheets |
| `motion_test.py` | the hop on twos with a camera push and focus pull |

A new character is one spec dict like `SAMI` (sizes in metres, colours as hex) passed to `Character`.

---

## 11. Measured costs (30 Nov 2026)

4 CPU cores, no graphics card, 1280x720, `nice -n 5`. The machine was shared with other helpers throughout
(load 2 to 10), so two numbers are given: seconds on the clock, and seconds of pure work (processor time divided
by the four cores). Full log: `docs/previews/toon/timings.txt`.

| Look | Samples | Pure work per picture | On the clock, load 2 to 5 | On the clock, load 5 to 10 |
|---|---|---|---|---|
| **Flat cel** | 3 | **2.0 to 3.0 s** (wide 2.0 to 2.3, medium 2.8 to 3.0, close 2.7 to 2.9) | 2.8 to 3.7 s | 3.9 to 5.7 s (first runs up to 7.1 s) |
| Soft clay | 6 | 4.9 to 7.8 s | 5.3 to 10.8 s | 9.9 to 14.6 s |
| Glossy plastic | 6 | 4.2 to 6.6 s | 8.0 to 15.3 s (load 5 to 9) | 6.1 to 12.8 s |

- **Against the 1 to 3 second target:** the cel look meets it in pure work (2.0 to 3.0 s) and missed it on the
  clock while other helpers were using the machine. Clay and plastic do not meet it.
- Cel cost by samples (pure work): 1 sample 0.9 to 1.1 s; 2 samples 1.5 to 2.0 s; 4 samples about 3.5 s
  (close); 8 samples 5.0 to 6.7 s. In stills, 2 and 4 samples looked almost the same. Two samples was not
  tested in motion.
- The outline shells are about a quarter of the cost; noise cleaning about a tenth.
- The first picture after a change (which is what every new drawing is) cost 0.1 to 0.5 s more in pure work.
- Night with stars: 3.6 s of pure work for the wide shot (one measurement).
- Small pictures: model sheet cells 0.2 to 2.7 s; 640x360 motion test 0.5 to 1.0 s.

**Not measured, estimates only:** a whole film. A 160-second film has 3,840 pictures; at about 3 s each that is
a little over 3 hours of machine time alone on a quiet machine. Because characters are on twos, a shot with a
locked camera needs only every second picture drawn (the other is a copy), which would halve it. Neither figure
has been run.

**To get safely under 3 s on the clock:** run films when the machine is otherwise idle; or use 2 samples (needs
a motion test first); or draw locked-camera shots once per held drawing.

---

## 12. Known weaknesses (honest list)

1. **Stills only, plus one 24-picture hop.** No walk cycle, no lip movement, no full shot has been animated.
   The hose limbs are re-shaped in code for every drawing; that works in the hop test but is unproven for a walk.
2. **Outlines are bold but not perfectly clean** at 3 samples: edges of blurred things look slightly sketchy.
   Six samples fixes it at twice the cost.
3. **Very soft blur is grainy** at 3 samples (the first pictures of the motion test). Use 6 for shots that begin
   on a heavily blurred subject.
4. **Eyes cannot look sideways.** The dark-oval design has no pupil to move; a look is acted with the head.
   This is the price of never having a stare.
5. **Sami's side view** reads darker than his other views; a profile shot needs the key light swung toward the face.
6. **Hands are mittens.** Holding small things or counting on fingers will need a hand variant.
7. **Grandpa's mouth sits on his beard,** not above it as the character sheet says; an open mouth there is small.
8. **Night and golden evening** were checked in one wide and one close picture each, not tuned shot by shot.
9. **Patterns are simple.** Wood grain and knit lines disappear in wide shots; that is acceptable but means wide
   shots lean on shape and colour alone.
10. **The clay and plastic looks** were tuned less than cel; they share the kit and could be improved.
11. **No reviewer other than the art director has looked at these pictures yet.**
