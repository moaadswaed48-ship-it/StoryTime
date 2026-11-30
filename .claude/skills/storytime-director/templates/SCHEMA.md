# Fields of `shots.json` and `cues.json`

Both files are plain JSON. Any key that starts with `_` is a note and is ignored by every tool. Frame numbers are
film frames, 1-based, at 24 fps: frame N starts at (N - 1) / 24 s of the sound. `scripts/validate.py` checks
everything marked "checked".

## `shots.json`

Top level

| Field | Meaning | Checked |
|---|---|---|
| `title`, `story` | the film's title and the story id (`a13`) | |
| `ageGroup` | `2-3`, `4-5` or `6-8`; sets every length limit | yes |
| `purpose` | `film` (default) or `test`: a test film's total length is only a note | yes |
| `fps` | 24 | yes |
| `width`, `height` | final picture size (1280 x 720 unless decided otherwise) | |
| `frames` | the film's length in frames; the last shot must end here | yes |
| `cast` | character id -> `{height_m, palette}`; every shot's `characters` must be in it | yes |
| `light` | light key -> description; every shot's `light` must be a key | yes |
| `screenDirection` | `{rule, travel: {character: "L>R" or "R>L"}}` | yes |

Per shot (`shots[]`), in film order

| Field | Meaning | Checked |
|---|---|---|
| `id` | `S1`, `S2`, ... (unique) | yes |
| `name` | a short name | |
| `first`, `last` | the shot's frames; shots are contiguous from 1 to `frames`, no gaps or overlaps | yes |
| `render_first`, `render_last` | frames the scene code draws; wider than the shot only for a dissolve | yes |
| `sync` | name -> frame that must be hit; each must be a key action of `cues.json` at the same frame | yes |
| `framing` | `extreme-wide`, `wide`, `full`, `medium`, `medium-close`, `close`, `extreme-close`, `insert`, `macro`, `over-shoulder`, `two-shot`, `pov` | yes |
| `angle` | `eye-level`, `child-eye`, `low`, `ground`, `high`, `top-down`, `over-shoulder` | yes |
| `lens_mm` | focal length, 35 mm-equivalent (12-200; close-ups 50-100, wides 24-35) | yes |
| `move` | words from `locked`, `push`, `pull`, `pan`, `tilt`, `truck`, `track`, `crane`, `arc`, `drift`, `settle`, `rise`, `focus`, `follow`, `hold`, joined by `-` or `+` (`crane-up + settle`). Never `handheld`, `shake`, `whip`, `zoom`, `dutch`, `orbit`, `spin`, `snap` | yes |
| `focus` | what is sharp, and any pull | present |
| `characters` | cast ids in the shot | yes |
| `light` | a key of the `light` table | yes |
| `action` | what happens, plainly | present |
| `emotion` | what the child should feel | present |
| `eyeline` | where each character looks | warned if missing |
| `screen` | character -> `L>R` / `R>L` direction of travel in this shot | yes, against `travel` |
| `crossing` | why this shot may break the screen direction (an on-screen turn, a neutral shot) | |
| `why` | why the shot is framed and moved this way | present |
| `exception` | why this shot may be shorter or longer than the age range (turns the warning into a note) | |

The Blender harness reads `id`, `first`, `last`, `render_first`, `render_last` and `sync`, and ignores the rest.

## `cues.json`

| Field | Meaning | Checked |
|---|---|---|
| `fps`, `frames` | must equal `shots.json` | yes |
| `transitions[]` | `{type: fade-in / fade-out / dissolve, first, last, from, to}`; a dissolve needs both shots to draw its frames. `splice.py flatten` applies them; `qc.py` allows black frames inside fades | yes |
| `beats[]` | `{id, frame, what}`; ids `setup`, `turn`, `ending` expected | warned |
| `cuts[]` | `{frame, to, type}`; `frame` is the first frame of the incoming shot. Must match the shot boundaries one to one. Ages 2-3: never two within 3 s | yes |
| `actions[]` | key actions `{id, frame, shot, what}`; every `sync` of `shots.json` must be one | yes |
| `sounds[]` | `{id, layer: ambience / foley / music, frame or first + last, for: action id, what}`. All three layers present; every key action has a sound (`for`, or a sound within 3 frames). No `voice` | yes |
| `silences[]` | `{first, last, why}`; one should end in the 4 s before the `turn` beat | warned |
| `quiet[]` | stretches kept for the later voice: `{id, shot, first, last, for: line id, stretch}`; inside one shot, at least 1.5 s, and `stretch` says what keeps moving when the stretch is lengthened for a longer language | yes |
| `holds[]` | still pictures `{first, last, why}`: one at the opening, one ending on the last frame (at least 3 s for ages 2-3). `qc.py` does not call these frozen | warned |
