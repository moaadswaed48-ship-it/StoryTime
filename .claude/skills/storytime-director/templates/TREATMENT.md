# <Story id> "<Title>": film treatment

Age group: <2-3 | 4-5 | 6-8>. Target length: <from story.json film.targetSeconds, inside the age range>.
Written <date> by <helper, model>. Source files read: `content/stories/<id>/story.json`, `cast.json`, `en.json`
(+ the other languages for line lengths), `docs/story-room/age-<group>.md` §3 and §5, `docs/film/STYLE-BIBLE.md`
§2-9. The author's text is not changed here (CLAUDE.md rule 3).

## 1. Three structures, and the choice

1. **<Name>**: <three or four lines: opening image, shape, ending, why it might work>.
2. **<Name>**: <...>.
3. **<Name>**: <...>.

**Chosen: <n>, because** <the reason in two or three lines: what it does for this age, this story's lesson, and
the film's memorable moment>. Opening image: <...>. Ending image (held still <n> s): <...>.

## 2. Logline and arc

**Logline:** <one sentence: who wants what, what changes>.

- **Setup** (frames <a-b>): <...>
- **Turn** (frame <n>): <...>
- **Ending** (frames <a-b>): <...>

The lesson (from `story.json` `lesson`) is felt through <the action>, never spoken as a moral.

## 3. Benchmark

| Work | Learn | Do not take |
|---|---|---|
| <title, year, maker> | <pacing, framing, light logic, music shape> | <characters, designs, melodies, shots> |

## 4. The memorable moment

<The one shot only this film has, where it sits (shot id, frames) and why it is the emotional peak.>

## 5. Look

- **Light keys** (one per time of day; copied into `shots.json` `light`): <key: sun height, direction, colour, fill>.
- **Palette**: <the story's light key from the style bible §3; characters' hex values from cast.json>.
- **Lenses and camera height**: <per kind of shot>.
- **Screen direction**: <the line of action; who travels which way; which side home is on>.
- **Cast sizes** (real heights, copied into `shots.json` `cast`): <character: metres>.

## 6. Shot list

The shot list lives in `shots.json` (one source; not repeated here). Summary for the reader:

| Shot | Frames | Seconds | Framing, lens, move | What happens | Why this way |
|---|---|---|---|---|---|
| S1 | 1-<n> | <s> | <...> | <...> | <...> |

## 7. Beat sheet

Second by second, from `cues.json` (the timing source):

| Time | Frame | Picture | Sound |
|---|---|---|---|
| 0.0 s | 1 | <...> | <...> |

## 8. Sound design

| Section | Ambience | Foley | Music |
|---|---|---|---|
| <shots> | <...> | <every action, its material> | <state, instruments> |

Near-silence before the turn: <frames, and the first sound after it>. Sound across a cut: <where>.
Loudness target -16 LUFS, true peak at or under -1.5 dBTP. No voice (stage 10).

## 9. Room for the voice

| Line id (`<lang>.json` film[]) | Shot | Quiet stretch (frames) | What keeps moving if it must run longer |
|---|---|---|---|
| f01 | S1 | <a-b> | <breathing, leaves, clouds> |

Longest of the four languages for each line: <estimate from text length; mark as estimate>.

## 10. Age rules answered

- Shot lengths inside <range>; exceptions: <shot: why>.
- Cuts: <never two within 3 s (2-3)>; reactions held <2 s | 1 s>.
- Opening held picture: <...>. Closing held picture: <n> s, then the film stops.
- Nothing scary: <how the story's tense moment stays safe>.
- No words in the picture; lower fifth calm for captions.

## 11. Do-not-show list (this film)

The standing list in `.claude/skills/storytime-director/reference/review.md` §2, plus:
- <...>

## 12. Risks, and what I am least sure of

- <...>
