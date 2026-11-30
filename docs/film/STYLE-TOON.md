# StoryTime toon look: the style bible for films drawn in code

Draft for the owner's approval, 30 Nov 2026. Made with the kit in `src/studio3d/toon/` (Blender 5.2.5, Cycles on
the CPU, no AI picture or video tools, no downloaded models or textures). Pictures: `docs/previews/toon/`.

**The default look is now "storybook" (section 0).** The owner chose it on 30 Nov 2026 with his reference
picture: a feature-film style 3D cartoon, soft and warm, with no outlines. It costs about 4 to 7 seconds of work
for one 1280x720 picture, against 2 to 3 seconds for the flat cel look and about 30 seconds for the fur in the
hedgehog film.

The three earlier looks (flat cel, soft clay, glossy plastic toy) stay in the kit as one-word switches. Sections
1 to 12 were written for them. Their rules for proportions, motion, staging and what never to do still hold for
storybook, except where section 0.1 says otherwise.

Words used here: a **drawing** is one pose of a character; a **picture** (frame) is one of the 24 images in a second.

---

## 0. The storybook look (the default since 30 Nov 2026)

The owner's target: `docs/film/reference/owner-style-30nov.jpg` ("I want this style of cartoon"). That picture is
a style target only and is never used in the product. Ours next to it: `docs/previews/toon/storybook-vs-reference.jpg`.
Code: `src/studio3d/toon/storybook.py` (materials, light, grade, faces) and `storybook_world.py` (the garden).

### 0.1 The look in one paragraph

A feature-film style 3D cartoon. Soft rounded forms and **no outlines**. Big glossy eyes with a white, a coloured
iris, a dark pupil and two catchlights. Rosy cheeks. Skin that is soft and warm, cloth with a faint weave, hair in
soft sculpted clumps. One warm golden sun with soft-edged shadows, a cool fill from the sky and a warm glow from
the ground. A lush garden: real little leaves, dense flower beds in many colours, tiled-roof houses, a dirt path
with pebbles. Shallow focus: flowers close to the lens melt into soft colour. A gentle warm grade.

**Where it overrides sections 1 to 9** (everything not listed here still holds: proportions, hose limbs, mitten
hands, drawing on twos, squash and stretch, the camera rules, the never-do list):

| Paint-box looks (cel, clay, plastic) | Storybook |
|---|---|
| Bold plum outline on everything | No outline at all (`outline.add` does nothing in this look) |
| Eyes are dark ovals, no white, no iris | Eyes have a white, an iris, a pupil; they can look sideways (0.3) |
| Blush is a flat disc | Blush is a soft gradient painted into the skin |
| Mouth never shows teeth | An open smile shows ONE soft band of upper teeth, no gaps, plus the tongue |
| Shadows are flat violet | Shadows are soft; shade is cool from the sky and warm from the ground |
| Loud paint-box world colours | Natural garden colours (the kit swaps them: `storybook.NATURAL`) |
| Flat colour exactly as the hex | The hex is the paint; the picture is warmer in sun and cooler in shade |
| No grass blades, no leaves | Chunky grass tufts and real leaves, packed into one mesh per kind |
| Exact colours ("Standard" view) | AgX view, "Punchy" look, slightly warm white balance, soft glow on highlights |

Still forbidden: fur and hair strands, cloth and water simulation, photo textures, downloaded models, AI
pictures, realistic skin detail (pores, wrinkles), half-open lids, a shadow across a face.

### 0.2 Faces and the eye spec

Faces are still built from whole parts that are swapped on a drawing change (`set_face`), and the same cast
files are used. The storybook look changes these parts (all numbers are in `storybook.py`):

- **Eye:** a soft dome, 22 percent bigger than the cast file's eye, 8 percent taller than wide, standing out
  0.46 of its half-width, so it still reads as an open eye in pure profile (white, iris, lash line). Sami's eye is 8.3 cm wide on a 37.6 cm head (22 percent of the head's width).
- **White:** warm white `#FFF6EC`, shading to a lavender grey under the upper lid. Never pure paper white.
- **Iris:** 77 percent of the eye's half-width. A gradient: the glow colour at the bottom (`#C98A3C`), the iris
  colour at the top (`#7A4A22`), darker again under the lid, and a dark ring at its edge. A cast file may set
  `iris` and `iris_glow`.
- **Pupil:** 52 percent of the iris, near black, soft edge.
- **Catchlights:** exactly two, pure light. The big one upper left (0.30 of the iris), the small one lower right
  (0.13), on the same side in both eyes. They travel with the iris.
- **Lash line:** a soft dark-brown arc along the upper edge, thicker toward the outer corner. Two or three short
  lashes at the outer corner only where the cast file asks (`"lashes": 2`). No lower lash line.
- **Rest position:** the iris sits a little high and touches the lash line, so white shows at the sides and
  below. White all the way round reads as fright: keep it for a real surprise.
- **Looking:** `character.look(yaw, pitch)` in degrees (up to 38 sideways, 28 up or down), or
  `character.look(target=(x, y, z))`. The head does not turn. In the other looks this call does nothing.
  In a profile shot, let the eyes look 15 to 25 degrees toward the camera side: more iris shows.
- **Closed eyes:** the same arcs as before (`eyes="happy"` or `"rest"`), swapped as a whole part. A blink is
  one drawing. No half-open lids.
- **Brows:** soft bars in the hair colour. **Nose:** one small ball in the skin colour.
- **Mouth:** 22 percent wider than the cast file. `grin` shows the band of upper teeth and the tongue.
- **Cheeks:** a soft rosy gradient (`#F2606A`, 55 percent at its centre for children, 30 percent for adults),
  2.4 times the radius of the old blush disc. The lower half of the head is 4 percent wider (chubby cheeks).
- **Hair:** the same balls as the other looks, melted into one soft mass with gentle strand grooves. White hair
  becomes soft and matte ("wool"). The forehead curl and other recognition marks stay.
- **Clothes:** a soft hem ring where the top ends over the shorts or trousers, so it reads as a garment.

### 0.3 Materials

Call `materials.make(name, "#hex", ...)` as before. In this look it also takes `kind=`; when you leave it out the
kind is guessed from the name (`sami_skin` is skin, `fence_wood` is wood, `trunk3` is bark).

| Kind | What it is | Used for |
|---|---|---|
| `skin` | Light passes a little way through it (2 cm), a warm soft sheen at the edges, no shine | faces, arms, legs, hands |
| `cloth` | Matte, soft fuzzy edge light, a 3 mm weave that shows only in close-ups | shirts, trousers, trims |
| `hair`, `wool` | Soft sheen, strand grooves, lighter and darker streaks; wool is matte and white | hair, beards, bees |
| `leaf`, `petal` | Thin: the sun glows through from behind | leaves, grass, stems, petals, wings |
| `ground`, `dirt`, `rock`, `wall` | Fully matte with gentle light and dark patches | lawn, path, stones, plaster |
| `wood`, `bark` | Matte, with grain relief | fences, sticks, trunks, window frames |
| `roof` | Clay tiles painted in overlapping rows, every tile a slightly different red | roofs |
| `leather`, `glossy` | Shoes and sandals; glasses, door knobs, beetles | |
| `face` | Softly lit flat colour | brows, mouth inside, tongue, teeth, lash line |
| `cloud` | Glows toward the sun, edges melt into the sky | clouds |

Rules:
- Skin is never shiny and never has bump detail. Shine belongs to eyes, shoes, glasses and beetles only.
- Fine detail (weave, strands, bark) fades out with distance so it cannot shimmer: weave is gone beyond 3.4 m,
  hair strands beyond 7 m, bark beyond 28 m. The lawn, the path and plaster carry no fine relief at all.
- Things that repeat (leaves, petals, blades, pebbles) go into ONE mesh per kind with a colour for each piece
  (`storybook_world.scatter`, `vcol=True`). A flower bed then costs the same as one object.
- Painted patterns still work (the split between shirt and shorts, sandal straps, knit lines). Painted dots and
  dashes on ground and leaves are dropped: real grass and leaves replace them.

### 0.4 Light rigs per time of day

`presets.apply(scene, time, "storybook")` builds the sky, the one sun and the fill colours.
There is **one real lamp, the sun.** No bounced light is traced. The fill is painted by every material: cool
from above (the sky), warm from below (the ground), and darker where surfaces meet (a short-range test). That is
why the look is fast and why smooth surfaces do not boil from picture to picture.

| | `afternoon` (default) | `morning` | `golden` | `night` |
|---|---|---|---|---|
| Use | the house look: warm late afternoon | fresh, clear | the last hour before sunset | moonlight |
| Sun height | 36 degrees | 26 | 13 | moon 48 |
| Sun direction | from the left, a little in front (turn -72) | front left (-34) | left side (-64) | front right (+35) |
| Sun colour, strength | `#FFCF8E`, 4.2 | `#FFF0D2`, 3.0 | `#FFB46A`, 3.0 | `#A9C8FF`, 1.3 |
| Shadow edge (sun width) | 5 degrees | 4 | 6 | 6 |
| Sky fill (from above) | `#A9C6F5`, 0.74 | `#B4D0FA`, 0.95 | `#A99FE0`, 0.85 | `#5F7CE0`, 0.85 |
| Ground glow (from below) | `#F3CF8E`, 0.62 | `#EEDFAE`, 0.70 | `#F0B47A`, 0.70 | `#5566B8`, 0.60 |
| Sky top / middle / horizon | `#1663D8` / `#3D8EEE` / `#8FC4F4` | `#1F78E6` / `#55A6F2` / `#B5DCF8` | `#2F5FC4` / `#E89A62` / `#FFCF88` | `#0A1448` / `#1B3690` / `#3F63C4`, stars |
| Haze starts at | 16 m | 14 m | 10 m | 10 m |
| Exposure | +0.78 | +0.55 | +0.6 | +1.25 |

- The key comes from the side and a little in front, never from behind the camera: a side sun gives the warm
  edge on arms and cheeks and puts shadows where they can be seen. Faces are staged toward it.
- Hair, brows, glasses, eyes and small flying things still throw no shadows (nothing shadows a face).
- A tree just outside the picture on the sunny side lays a soft pool of shade over the near ground: light
  subject, shaded foreground. Never let that shade reach a face.
- **Grade** (`storybook.GRADE`, set by `core.setup_render`): AgX view with the "Punchy" look; white balance
  6900 K (slightly warm; neutral at night); a soft glow on highlights brighter than 1.6. The model-sheet stage
  uses the same view without glow. `night` was checked in one picture only.

### 0.5 Camera and focus

The lenses and the eye-height rule of section 7 stay. Added for this look:

- **Something soft by the lens in almost every shot.** `storybook_world.foreground(scene, camera, spots)` puts
  big flowers close to the lens by screen position: `(x, y, metres from the lens, colour, size)` with x and y
  from -1 to +1. Keep them in the bottom corners, 0.45 to 1.0 m from the lens, never over a face or a hand that acts.
- **Wide shots open to f/1.7** (the other looks use f/2.8) so those flowers melt; the subject, 5 m away or
  more, stays crisp. Medium and close shots keep using `camera.focus_on(cam, point, depth)`.
- **Depth recipe:** soft flowers by the lens; a shaded strip of ground; the subject in the sun; the flower beds;
  houses and trees; the hill in haze; sky.
- **Upright pictures** (720x1280, for phones) work: `foreground` and the lens rules follow the long side.
- The head never sits in front of a busy flower bed: keep path, sky, lawn or a plain wall behind faces.

### 0.6 The garden kit (`storybook_world.py`)

`props.tree`, `bush`, `anemone`, `tuft`, `land` and `path` build their storybook versions on their own when this
look is on, so a scene written for the other looks is dressed without changes. Extra pieces to call:

| Call | What you get |
|---|---|
| `flower_bed(points, height_fn, ...)` | many flowers (cosmos, daisy, zinnia, poppy) in planted colour patches |
| `along_path(points, width, n, spread, ...)` | spots in a band beside a path, for beds and grass |
| `grass(points, height_fn, ...)` | chunky tufts of rounded blades |
| `tree(loc, height, crown, leaves=2600)` | bark trunk, three boughs, a dark heart, real leaves |
| `bush(loc, size, flowers=[colours])` | a leafy bush, with blossoms if asked |
| `house(loc, turn, size, wall, roof)` | plastered house, clay-tile roof, door, windows, chimney |
| `path(...)` | beaten earth with a soft crown, pebbles, grass creeping over the edges |
| `foreground(scene, cam, spots)` | the soft flowers by the lens (0.5) |

The A04 test garden holds about 840 flowers, 1,500 grass tufts, 26,000 leaves, 2 houses, 11 trees and 11 bushes
(`scene_a04.dress_storybook`). Flower heads are 9 to 15 cm across: big enough to read in a wide shot.
Red is still saved for the story's anemones and the hilltop.

### 0.7 Measured cost (30 Nov 2026)

4 CPU cores, no graphics card, 1280x720, `nice -n 5`, the dressed A04 garden (about 840 flowers, 1,500 grass
tufts, 26,000 leaves, 2 houses, 11 trees). The machine was shared with two other helpers the whole time (load 5
to 15; 4 means all cores busy), so a quiet-machine time on the clock was **not measured**. Raw log:
`docs/previews/toon/timings-storybook.txt`.

| Samples | Pure work per picture (processor time / 4) | On the clock |
|---|---|---|
| 4 (draft, bulk) | wide 3.5 to 3.9 s, medium 4.8 to 4.9 s, close 5.2 to 5.7 s | 7.5 to 12.3 s at load 8 to 9 (one at 19.7 s) |
| **5 (the film setting)** | **wide 4.1 to 5.1 s, medium 5.5 to 5.9 s, close 6.4 to 6.6 s, upright hero 5.0 to 6.0 s** | 8.1 to 9.5 s at load 5 to 6.5 (wide, medium, upright hero), close-up 11.1 s; 12.6 to 17.2 s at load 7 to 10; up to 24.5 s at load 12 |
| 8 (a hero still) | wide 6.5 to 6.9 s, medium 8.9 to 9.1 s, close 9.6 to 9.9 s | 13.6 to 22.7 s at load 7 to 9 |

- **Against the target of under 10 seconds on the clock:** met by the wide, medium and upright pictures when the
  load was 5 to 6.5 (8.1 to 9.5 s); the close-up took 11.1 s even then. Missed whenever the other helpers were
  busier: 12 to 25 s. In pure work every picture is under 7 s at the film setting, so a machine left to itself
  should meet it; that was not measured.
- Cost grows in a straight line: about 0.6 to 1 s fixed (noise cleaning, glow, sending the scene) plus about
  1 s per sample. A close-up costs the most (skin and eyes fill the picture).
- It is about twice the flat cel look (2.0 to 3.0 s) and about a fifth of the fur in the hedgehog film (30 s).
- 4, 6 and 8 samples look almost the same in stills (the noise cleaner does the work); edges are a little
  rougher at 4.
- **Flicker test** (two neighbouring pictures of a slow push-in, against the same pair at 48 samples): nothing
  boils on smooth surfaces (sky 0.03, wall 0.3, hill 0.5, path 0.7 levels out of 255). What changes sits on edges
  and fine detail: the flower beds shimmer a little (7.6 levels on average inside the bed), and so do the edges of
  the eyes. More samples help only slightly (flicker 1.7, 1.6, 1.5 levels at 4, 6, 8 samples). The same grain
  pattern is used on every picture, which is what stops the boiling. Tested in one shot only, at 4, 6 and 8
  samples, not at 5, and before the last small tweaks.
- **Not measured, estimate only:** a 160-second film is 3,840 pictures; at about 5.5 s each that is close to 6
  hours of machine time alone if every picture is drawn, about 3 hours if locked-camera shots are drawn once
  per held drawing (characters are on twos).
- Cheaper dials, in order of how little they hurt: 4 samples; fewer flowers and leaves in `dress_storybook`;
  `storybook.AO_SAMPLES = 0` (no crease darkening: measured as almost no saving, so leave it on);
  `storybook.GRADE["bloom"] = False` (measured: under 0.1 s).

### 0.8 How to call it

```python
import sys; sys.path.insert(0, "/home/user/StoryTime/src/studio3d")
from toon import core, materials, presets, props, characters, camera
from toon import storybook_world as W

sc = core.reset_scene()
materials.set_variant("storybook")                    # the one switch
presets.apply(sc, "afternoon", "storybook")           # or "morning", "golden", "night"
g = presets.ground_colours("afternoon")
ground = lambda x, y: 0.0
props.land(ground, g)
road = [(0, -8), (0.5, 0), (-1, 8)]
props.path(road, 1.4, ground, g)                      # with pebbles and grassy edges
W.flower_bed(W.along_path(road, 1.4, 300), ground)    # flowers on both sides
props.tree((4, 6, 0), height=3.6, crown=1.7)          # leafy
W.house((6, 14, 0), turn=-20)
sami = characters.Character(characters.SAMI, loc=(0.3, 0, 0), facing=-20)
sami.set_face(eyes="open", mouth="grin", brows=0.6)
sami.look(target=(1.0, -3.0, 1.2))                    # the eyes turn, the head stays
cam = camera.make(sc, "cam", "medium", pos=(0.8, -4.5, 0.9), look_at=(0.3, 0, 0.7))
camera.focus_on(cam, (0.3, 0, 0.7), depth=0.6)
W.foreground(sc, cam, [(-0.9, -0.85, 0.9, "#f0609c", 0.06), (0.95, -0.9, 0.8, "#8e6fe0", 0.06)])
core.setup_render(sc, "storybook")                    # 1280x720, 5 samples, AgX, warm grade, glow
core.render_still(sc, "/some/folder/picture.png")
```

The test scene: `nice -n 5 blender -b --factory-startup -P src/studio3d/toon/scene_a04.py -- --variant storybook
--shots wide,medium,close --out OUT` (add `--shots hero --res 720x1280` for the upright picture, `--time golden`
for another time of day, `--samples 4` for a draft).

Dials, all in `storybook.py`: `TIMES` (light), `GRADE` (look, warmth, glow), `KINDS` (materials), `IRIS`,
`PUPIL`, `EYE_SCALE` (eyes), `AO_SAMPLES` (0 switches the crease darkening off). A cast file may add
`iris`, `iris_glow`, `lashes`, `sb_eye`, `sb_mouth`, `sb_blush`, `sb_cheeks`.

### 0.9 The honest gap to the reference

Look at `docs/previews/toon/storybook-vs-reference.jpg` with this list beside it. The light, the colour, the eyes,
the garden and the depth are close in feeling. The figures themselves are not yet at the reference's level.

1. **Bodies are still simple toys.** Arms and legs are soft hoses without elbows or knees, hands are mittens
   without fingers, feet are beans. The reference has modelled hands, knees, a tummy, shoes with soles. This is
   the biggest gap, and Grandpa (a tall thin adult) shows it most.
2. **Heads are near-perfect balls with parts stuck on.** No sculpted cheeks that lift in a smile, no lips, no
   chin, no eye sockets, no eyelids (closed eyes are swapped arcs). The reference has all of these.
3. **Clothes are painted on the body** with a hem, collar and cuffs added. No folds, no dress that hangs, no
   stitching or embroidery.
4. **Hair is one soft mass with grooves,** not locks with loose strands at the edge.
5. **Light is one sun plus painted fill.** No true bounced light (no warm glow from the path under a chin), no
   leaf-dappled sun patches (our tree shadows are soft pools), no glow inside leaves beyond a simple one.
6. **Surfaces are plainer.** The reference has rich hide, cloth and wood detail; ours has a faint weave, simple
   grain, painted roof tiles, plain plaster.
7. **Plants are simpler.** Leaves are folded shapes without veins, flowers come in four types, grass is tufts
   on a plain lawn.
8. **Colour:** the reference is a little richer and more golden. Pushing ours further washes out skin.
9. **Sharpness:** 1280x720 at 5 samples; fine flower detail shimmers slightly when the camera moves.
10. **No storybook animal exists yet** (the reference's elephant), and no girl character with lashes and a dress.
11. **Stills only.** Nothing has been animated in this look: no walk, no blink, no eye movement in motion.
12. **Night, morning and golden hour** were checked in one or two small pictures each
    (`docs/previews/toon/storybook-times-of-day.jpg`), not tuned shot by shot.
13. **Only the art director has looked at these pictures.** No fresh reviewer yet.

What would close the most distance next, in order: (a) a new body kit with elbows, knees, real hands and a
separate garment layer; (b) a sculpted head with cheeks, lids and lips; (c) leaf-dappled light.

---

## 1. The paint-box looks (cel, clay, plastic) in one paragraph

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
materials.set_variant("cel")                      # or "clay", "plastic"; "storybook" is the default look: section 0.8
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
| `storybook.py` | the storybook look: materials by kind, eyes, cheeks, hair, light rigs, grade (section 0) |
| `storybook_world.py` | the storybook garden: flower beds, leafy trees and bushes, grass, path with pebbles, houses, foreground flowers |
| `gait.py` | walks and runs (added by the A04 film helper) |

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
4. **Eyes cannot look sideways** in the paint-box looks. The dark-oval design has no pupil to move; a look is
   acted with the head. (The storybook eyes can look: section 0.2.)
5. **Sami's side view** reads darker than his other views; a profile shot needs the key light swung toward the face.
6. **Hands are mittens.** Holding small things or counting on fingers will need a hand variant.
7. **Grandpa's mouth sits on his beard,** not above it as the character sheet says; an open mouth there is small.
8. **Night and golden evening** were checked in one wide and one close picture each, not tuned shot by shot.
9. **Patterns are simple.** Wood grain and knit lines disappear in wide shots; that is acceptable but means wide
   shots lean on shape and colour alone.
10. **The clay and plastic looks** were tuned less than cel; they share the kit and could be improved.
11. **No reviewer other than the art director has looked at these pictures yet.**
