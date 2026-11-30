---
name: storytime-director
description: Directs a StoryTime story film (children 2-8, drawn and animated entirely in code, Blender Cycles on the CPU) from the story files to a checked MP4. One fixed order of work, each step with its file and its gate. TREATMENT.md, shots.json, cues.json (the one timing source), model sheet, storyboard from the real scene code, key-moment test render, full render, QC scan, splice-fix and encode. Has scripts that validate the plan, tile storyboards, scan finished films for black, frozen, flashing and tiled frames and for loudness, and splice re-rendered frames. Use it whenever a helper plans, renders, checks, fixes or reports on a StoryTime film or a single shot.
---

# StoryTime director

You direct one story's film. The film is judged in this order: **does it feel safe and warm to a small child, does
it read at once on a phone, does it sound right, does it move well, does it look good.** A good-looking frame is only
the start.

Three things make films come out consistent and free of mistakes, and every step below serves them:
1. **Shots are data, and one timing file drives everything.** `shots.json` says what each shot is and `cues.json`
   says when everything happens. The scene code, the sound, the checks and the later voice all read the same two
   files. Nothing is timed by hand in two places.
2. **Every step ends at a gate.** A script or a picture you look at decides whether you go on. You do not go on
   because the step "should be fine".
3. **Say what was verified and what was not.** A film that was not watched at full speed with sound has not been
   watched.

Project rules that bind every film (from `CLAUDE.md`): pictures and films are drawn and animated in code, with no AI
image or video tool and no asset from the old build (rule 1). No single story's look becomes the brand (rule 2). The
author's Arabic text is never changed (rule 3). Nothing invented (rule 4). No words in the picture: captions live
outside the art, so one film serves four languages (rule 5, master plan section 7). Motion has a rest state
(rule 8). Spending money or creating accounts needs the owner's yes (rule 9).

## When to use it

- Planning a new story film or rebuilding one: start at step 1.
- Rendering, checking or fixing an existing film: read its `TREATMENT.md`, `shots.json` and `cues.json` first, run
  `scripts/validate.py`, then go to the step you need.
- A single test shot (a look test, a speed test): steps 2, 3, 6 and 8 still apply, at the size of the job.

Not for: book pictures, activity pictures, or the site's film player.

## Read first

| File | What you need from it |
|---|---|
| `CLAUDE.md`, then `docs/HANDOFF.md` | the hard rules, and where the film work stands today (a toon look may be in `src/studio3d/toon/`) |
| `content/stories/<id>/story.json` | `ageGroups`, `film.targetSeconds`, `film.shots` (action, sound, line ids), the pages the shots grow from |
| `content/stories/<id>/cast.json` | each character's colours, build and `manner` (the signature gesture) |
| `content/stories/<id>/en.json` (and the other languages) | the film lines (`film[]`): how long each spoken line will need |
| `docs/story-room/age-<group>.md` sections 3 and 5 | film limits and what to avoid for that age |
| `docs/film/STYLE-BIBLE.md` sections 2 to 9 only | render look, light, palette, lenses, composition, cut rhythm, acting. Ignore its header box and sections 10 to 13 (a cancelled AI plan) |
| `reference/craft.md` (this skill) | how to shape the story, place the camera, act, and design the sound |
| `reference/blender.md` (this skill) | the frame-loop contract, Blender 5.2 traps, measured costs on this machine |
| `reference/review.md` (this skill) | the separate QC pass, the do-not-show list, the report |

`content/SCHEMA.md` explains the story files. The `CHARACTERS-*.md` files in `docs/film/` were written for a
cancelled AI plan: use their design ideas and colours, never their prompts.

## Where a film's files live

| What | Where | In git? |
|---|---|---|
| The plan: `TREATMENT.md`, `shots.json`, `cues.json`, `model-sheet.jpg`, `storyboard.jpg` | `docs/film/<id>/` | yes (small files) |
| Scene and sound code | `src/studio3d/films/<id>/` (or the location `docs/HANDOFF.md` names) | yes |
| Rendered frames, flat frames, patches | `studio/out/<id>/render/`, `.../flat/`, `.../patch/` | no (ignored) |
| QC reports and strips | `qa/out/film-<id>/` | no (ignored) |
| The film | `studio/out/<id>/<id>.mp4`; a phone-size preview for the owner in `docs/previews/<id>/` only for pilot films | pilots only |

## The order of work

Each step names its file and its gate. Do not start a step while the gate before it is open.

| # | Step | File | Gate (all must hold) | Model |
|---|---|---|---|---|
| 1 | Treatment | `TREATMENT.md` (from `templates/`) | three structures and a reasoned choice; logline; setup, turn, ending; benchmark learn / don't-learn; do-not-show list; every age rule answered | Opus high |
| 2 | Shot table | `shots.json` | `validate.py shots.json` has 0 errors | Opus high |
| 3 | Timing | `cues.json` | `validate.py shots.json cues.json` has 0 errors, every warning fixed or justified | Opus high |
| 4 | Model sheet | `model-sheet.jpg` | rendered by the real character code; turnaround, 3-4 expressions, 2-3 key poses, palette; looked at at phone size; passes the safety list | Fable high only for a new character design, else Opus high |
| 5 | Storyboard | `storyboard.jpg` | 6-9 key shots drawn by the real scene code at small size, tiled by `storyboard.py`; screen direction, eyelines and sizes hold across it | Opus high |
| 6 | Key-moment test | `studio/out/<id>/test/` | every key action of `cues.json` and the first, middle and last frame of each shot rendered at final quality; seconds per frame measured; predicted full render fits the time you have | Opus high |
| 7 | Full render | `studio/out/<id>/render/` | every frame of every shot present and valid (the harness skips finished frames, so a stopped render resumes) | (a background job) |
| 8 | QC | `qa/out/film-<id>/` | `qc.py` on the flat frames: 0 failures; every warning looked at; every cut strip looked at by eye | Sonnet |
| 9 | Splice-fix | `studio/out/<id>/patch/` | only changed frames re-rendered; all fixes of the round spliced; QC run again on the whole film | Opus high |
| 10 | Encode | `<id>.mp4` | one encode; `qc.py` on the MP4 passes (length, loudness -16 LUFS, true peak, no black or tiled frame) | Sonnet |
| 11 | Separate QC pass | `qa/out/film-<id>/review.md` | a fresh helper, who did not build the film, checks it against `reference/review.md`; its findings fixed (back to step 9) or reported | Sonnet |
| 12 | Report | your final message | the reporting rule below | |

### 1. Treatment (`TREATMENT.md`)

Copy `templates/TREATMENT.md` and fill every section before any drawing. Write it from the story files, not from
an earlier film. The essentials (details in `reference/craft.md`):
- **Three candidate structures**, a few lines each, then the one you chose and why. The first idea is usually the
  obvious one; the second and third make you choose.
- **Logline** in one sentence; **arc** as setup, turn, ending. One subject, one wish, one change.
- **Benchmark**: one or two films, title sequences or picture books that set the bar for this story. Write what to
  learn (pacing, framing, light logic) and what not to take (characters, designs, melodies, specific shots).
- **The memorable moment**: one shot only this film has (a scale reveal, a long held take, a transition made from
  the story's own world). Put it at the emotional peak.
- **Do-not-show list** for this film: the standing list in `reference/review.md` plus anything this story adds.
- **Quiet stretches**: where each future voice line will sit and what keeps moving while it is spoken.

### 2. Shot table (`shots.json`)

Copy `templates/shots.json` (fields in `templates/SCHEMA.md`). Per shot: `id`, `first`, `last` (film frame numbers,
1-based, contiguous), `render_first` / `render_last` (only wider where a dissolve needs both shots), `framing`,
`angle`, `lens_mm`, `move`, `focus`, `characters`, `action`, `emotion`, `why`, `light`, `eyeline`, `screen`, `sync`.
The top of the file holds the cast table (each character's real height in metres, used in every shot), the light
keys (one per time of day) and the screen-direction rule. The Blender frame loop reads this same file (its
`id`, frame and `sync` fields; copy the harness per film and point it here, see `reference/blender.md` section 1).

`why` is not decoration: if you cannot say why a shot is framed and moved the way it is, change the shot.

### 3. Timing (`cues.json`)

Copy `templates/cues.json`. It is the only place where time is decided, at 24 fps, frame N starting at
(N - 1) / 24 s: transitions, story beats, cuts, key actions (with the frames the shots' `sync` must hit), sound cues
in three layers, near-silences, quiet stretches kept for the later voice, and held pictures. Scene code reads its
frames from here; sound code places every effect from here; `qc.py` reads fades and holds from here.

Run `python3 scripts/validate.py docs/film/<id>/shots.json docs/film/<id>/cues.json`. Fix every error. A warning is
either fixed or justified in the file (a shot's `"exception": "why"`). Run with `--strict` before the full render.

### 4. Model sheet

For each character new to the library: a turnaround (front, three-quarter, side, back), 3-4 expressions (at least
joy, surprise and sleepy or calm), 2-3 key poses from this film, and the palette as swatches with hex values, all
rendered by the same code that draws the film. Look at it at 390 px wide. Check: silhouette reads; eyes round,
glossy, with a normal catch light; no teeth; nothing that could read as creepy; sizes match the cast table. A
character used before keeps its sheet; only additions are drawn.

### 5. Storyboard

Render 6-9 key shots (the key actions of `cues.json` first) with the real scene code at small size and preview
quality, then `python3 scripts/storyboard.py docs/film/<id>/storyboard.jpg <pictures> --shots shots.json`. Under each
tile it writes the shot, its length, the frame, framing, angle, lens and move. Read the sheet for: screen direction,
eyelines, character sizes, the lower fifth kept calm for captions, the subject at least a third of the frame height
at key moments. If the owner asked to approve a storyboard, stop here and send it with the logline and what you are
least sure of. Otherwise go on.

### 6. Key-moment test render

Render at final quality: every key action frame plus the first, middle and last frame of each shot (the harness's
`--frames gate` gives the latter). Measure seconds per frame per shot and predict the full render (build time plus
frames times seconds). If the prediction does not fit, simplify now (see the cost table in `reference/blender.md`),
not after half the film is drawn. Tile the test frames and look at them.

### 7. Full render

Run in the background at low priority, one Blender at a time on this 4-core machine:
`nice -n 19 <blender> -b --factory-startup --python-exit-code 1 --python film.py -- --out studio/out/<id>/render
--frames all --shots S3`. One shot per process. The harness writes `<shot>/fNNNN.png` through a temporary name and
skips valid finished frames, so a stopped render resumes. Never start the same frames twice.

### 8. QC

`python3 scripts/splice.py flatten --shots shots.json --cues cues.json --render studio/out/<id>/render --flat
studio/out/<id>/flat` (applies the fades and dissolves), then
`python3 scripts/qc.py studio/out/<id>/flat --out qa/out/film-<id> --shots shots.json --cues cues.json --audio mix.wav`.
It checks every frame for black or one-colour frames, sudden jumps inside a shot, 3x3 tiling and grid seams, a
lost render tile, flashing (more than 3 swings a second), sudden brightening, frozen stretches outside the declared
holds and dark stretches, plus loudness, true peak, sudden loud moments, dead air and length. It writes
`qc-report.md`, a contact sheet, and a strip of the 3 frames before and after **every cut**. Look at every strip.
The report lists what the script cannot check; those are yours.

### 9. Splice-fix

Re-render only the frames that changed, into a patch folder (`--out studio/out/<id>/patch --frames 600-612 --shots
S6`). When **every** patch render has finished, run `python3 scripts/splice.py fix --shots ... --cues ... --render
... --patch ... --range 600-612,640 --flat ...` (several ranges in one call). It refuses a patch with a missing or
half-written frame, keeps the replaced originals, logs the patch and re-flattens only those frames. Then run QC
again on the whole film. If the same fix fails twice, stop and rethink the cause rather than patch a third time.

### 10. Encode

`python3 scripts/splice.py encode --flat studio/out/<id>/flat --audio mix.wav --out studio/out/<id>/<id>.mp4`: one
H.264 encode, sound gain set to -16 LUFS with the true peak at or under -1.5 dBTP. It refuses while any frame is
missing or unfinished. Then `qc.py` on the MP4 itself: encoding can add its own faults. Never send a film while a
patch is still rendering.

### 11. Separate QC pass

After the film "looks perfect", a fresh helper on Sonnet who did not build it runs `reference/review.md`: the
do-not-show list frame by frame on the strips, the age rules, a full-speed viewing with sound, and the QC report.
Its findings go back to step 9 or into the report.

## Rules for children 2 to 8

These come from `docs/story-room/age-*.md` sections 3 and 5 and the style bible; `validate.py` enforces the numbers.

| | Ages 2-3 | Ages 4-5 | Ages 6-8 |
|---|---|---|---|
| Film length | 2-3 min | 4-5 min | 6-8 min |
| Shot length, usually | 6-12 s | 4-10 s | 3-12 s |
| Shortest shot (error below) | 4 s | 3 s | 2 s |
| Cuts | never two within 3 s; cut only on a finished action | a 4-5 s sound-joke insert is fine | 3-5 s cuts allowed in action scenes |
| Reaction held | 2 s | 1 s | 1 s |
| Movement | one thing moves at a time; slow camera | calm camera; humour through movement | freer |
| Suspense | none beyond a game | mild, resolved in the same scene | real but safe, resolved before the end |
| Last picture | held still at least 3 s, then the film stops | held a few seconds | held, then stops |

For every age:
- **No words in the picture**: no letters, numbers, signs, logos or writing on clothes. Captions sit outside the
  art; keep the lower fifth of the frame calm.
- **Nothing scary**: no teeth, no glowing, red or slit-pupil eyes, no looming shadows, nothing hunting, falling or
  hurt, no dark enclosed space filling the frame, no angry adult, no being lost alone, no darkness as danger. Night
  is warm and safe (a lit window, stars, a friendly owl). Faces show joy, wonder, surprise, curiosity, mild worry,
  sleepy contentment, giggling; never fear, anger, tears or menace.
- **Gentle pacing**: open on a held picture, end on a held picture, no autoplay. No flashing (qc.py fails more than
  3 brightness swings in a second), no sudden brightness jump inside a shot, no sudden loud sound.
- **Camera**: locked shots most of the time, slow push-ins, slow trucks at walking pace, a slow crane for reveals,
  at most one fast pan per film. Never handheld shake, whip pans, zooms, dutch tilts or fast orbits (`validate.py`
  rejects them).
- **Motion has a rest state**: every shot still reads if the motion is reduced; idle life (breathing, blinking) is
  slow and soft.
- No child shown eating choking foods or holding chicks, reptiles or rodents (age briefs, section 5).

## Consistency rules

- **Sizes**: every character's real height is in the cast table of `shots.json` and the scene code reads it from
  there. Never rescale a character to fit a shot; move the camera instead. Size relationships (Mama about 1.5 times
  Little) hold in every shot.
- **Palette**: each character's colours come from `cast.json` (or its character file) as hex values in one place in
  the code. The story's light key may tint them; nothing else changes them. Saturation peaks on the subject; one cool
  colour sits against the warm range (style bible section 4).
- **Light per time of day**: each shot names a light key from the `light` table. The sun's direction, colour and
  height belong to the key, not to the shot, so a cut never moves the sun. A change of time happens inside one shot
  or across a clear transition, never by accident between two cuts.
- **Screen direction (the 180-degree rule)**: write the line of action and each character's direction of travel in
  `screenDirection`. Keep the camera on one side of the line within a scene. A character who travels left to right
  keeps doing so across cuts; to change direction, show the turn on screen or cut through a neutral shot (head-on or
  from behind) and say so in the shot's `crossing`.
- **Eyelines**: every shot says where each character looks (`eyeline`). If A looks screen right and slightly down
  at B, B looks screen left and slightly up at A in the reverse shot. A character looks at something real in the
  scene, never at nothing.
- **Props and state**: what a character holds, wears or has done stays true across cuts (the boot lies on its side
  in every shot after S4).
- **Signature gesture**: each character's `manner` from `cast.json` is repeated so children recognise them.

## Sound rules

- **Every visible action has a sound**, matched to its material (grass, wood, leather, water, fur). `validate.py`
  warns about a key action with no sound cue.
- **Three layers**: ambience (place and time of day), foley (tied to actions), music (follows feeling). Duck the
  music under key foley.
- **One near-silence before the turn**, so the first sound after it lands. Use sound to carry at least one cut (the
  next scene's sound starting a moment early, or the last scene's running on).
- **Loudness about -16 LUFS** integrated, true peak at or under -1.5 dBTP, no sudden loud sound, no scary music.
- **No voice yet.** Voices come in master plan stage 10, recorded per language. Leave the quiet stretches of
  `cues.json` free of busy sound so a line can sit there; idle motion fills them and can stretch.
- Sound is made in code (`src/audio/sfx.ts`, `src/audio/mix.ts`, `studio/scripts/music.mjs`) or from CC0 libraries
  listed in a credits file. Samples under other licences only after the owner agrees.

## Reporting rule

Your final report to whoever started you (and through them, the owner) follows the owner's rules:
- The first three lines carry everything: what is done, what is not, where to open it (a link or a file he can open
  on an iPhone; a path on a server is not a deliverable for him).
- Then a short list: each check you ran and its result (`validate.py` 0 errors; `qc.py` PASS, 0 failures, -16.0 LUFS;
  strips looked at; full-speed viewing with sound done or **not done**).
- Name what was **not** verified, plainly. Never write "done" for a step whose gate you did not close.
- Plain words, no labels invented while working.

## Model use

- **Opus 5.5, high effort**: treatment, shot table, timing, scene and sound code, splice-fixes.
- **Sonnet 5.5**: QC runs, reading strips and sheets, the separate QC pass, research reading.
- **Fable 5.2, high effort**: only to design a new character (and art-engine or style work the master plan gives
  it). Never `max` effort.
- Helpers inherit the main model; pin reading-heavy helpers to Sonnet.

## The scripts

All in `scripts/`, Python 3 with only the standard library, numpy and Pillow; ffmpeg for video and sound. Each has
`--help` and `--selftest`.

| Script | Does | Example |
|---|---|---|
| `validate.py` | checks `shots.json` against `cues.json` and the age rules | `validate.py shots.json cues.json [--strict]` |
| `storyboard.py` | tiles pictures into a labelled grid | `storyboard.py board.jpg S*/f*.png --shots shots.json` |
| `qc.py` | scans an MP4 or a flat frame folder; report, contact sheet, cut strips | `qc.py film.mp4 --out qa/out/film-a13 --shots ... --cues ...` |
| `splice.py` | `flatten`, `patch`, `fix`, `encode`, `video` | `splice.py fix ... --range 600-612,640` |

A worked dry run on the 30-second hedgehog test film is in `qa/out/director-dryrun/` (if still present): its
`shots.json` and `cues.json` are a good example of filled-in files.

## Credits

The directing method in this skill is adapted, in our own words and with changes for StoryTime, from the
Lemo-Opuscar guides `DIRECTOR.md`, `TECHNIQUE.md` and `AGENTS.md` by Lemomo (LemoLab),
https://github.com/lemomo-ai/lemo-opuscar, licensed CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/),
used under the additional permission in its `LICENSE` to adapt the docs into the project files of our own films.
`scripts/storyboard.py` is adapted from its `core/render/sheet.py` (MIT; notice in the file). See `CREDITS.md`.
This skill stays in `.claude/`; never copy it, or any part of it, into the site, the app bundle or anything shipped.
The working method also carries lessons from the owner's earlier successful video project (one timing file, shots as
data, frame scans, cut strips, splice-only fixes, a separate QC pass, a do-not-show list, honest reporting).
