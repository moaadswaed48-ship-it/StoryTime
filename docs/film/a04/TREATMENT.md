# A04 "Slow, Slow, Together": film treatment

Age group: 2-3. Length: 132 s (3,168 frames at 24 fps). `story.json` plans 160 s over 17 shots; the brief for this
pilot asks for about 2 minutes, so every shot keeps its job but is trimmed toward the short end of the 6-12 s range
for this age, and the story's two running shots (S3 and S4 there) became one.
Written 30 Nov 2026 by the A04 film helper (Opus 5.5). Source files read: `content/stories/a04/story.json`,
`cast.json`, `en.json` (ar, he, da checked for meaning and for line length), `docs/story-room/age-2-3.md` sections 3
and 5, `docs/film/STYLE-TOON.md`, `docs/film/CHARACTERS-A04.md` (design ideas only), `docs/OWNER-PREFERENCES.md`.
The author's text is not used or changed here (this story is StoryTime's own; no words appear in the picture).

**Look.** The owner's 30 Nov reference (`docs/film/reference/owner-style-30nov.jpg`): soft rounded 3D, no bold
outlines, big glossy eyes, warm golden sun with soft shadows, lush flowers, shallow focus. The film is drawn in the
kit's final "storybook" look (`docs/film/STYLE-TOON.md` section 0). The storyboard (`storyboard.jpg`) and the first
motion tests were drawn earlier in the flat cel look and say so; three shots were restaged after it (S4, S11, S16).

## 1. Three structures, and the choice

1. **One straight climb.** Bottom to top in one continuous journey, the camera always side-on, the refrain on every
   few steps. Simple and rhythmic, but the story's turn (Sami notices he has left Grandpa behind) gets no room, and a
   single side-on view for two minutes is flat.
2. **Two speeds, then one.** First half: Sami's speed (a burst, a fast pan, a run) against Grandpa's (step, tap).
   The middle: Sami stops, looks back, sees how far apart they are, runs back and takes his hand. Second half: one
   speed, theirs, and because it is slow, small things appear (butterfly, ladybird, bee) until the red top.
3. **Three looks.** Built around three "look!" moments (point at the top, butterfly, red field), each answered by a
   held reaction. Clear for little children, but it hides the lesson (slowing down) behind the discoveries.

**Chosen: 2, because** the lesson is felt in the film's own tempo: the first third is quick (the only fast pan, the
shortest shots), the turn is a stop and a near-silence, and after the hands join the camera only ever moves at
walking pace. The discoveries then come as the reward of going slowly, which is the story's point. Opening image: the
empty green hill with a small red patch at its top, held. Ending image (held 6 s): the two small figures side by
side on the warm rock in the red field.

## 2. Logline and arc

**Logline:** Sami races up the hill to the red flowers, finds Grandpa far behind, runs back to take his hand, and
going slowly together they find a butterfly, a ladybird, a bee and the whole red top.

- **Setup** (frames 1-744, S1-S4): the hill and its red top; Grandpa points; Sami bursts off and runs, then stops
  dead and turns round.
- **Turn** (frame 1537, S9): after a near-silence, Sami puts his hand into Grandpa's hand.
- **Ending** (frames 2569-3168, S15-S17): resting on the warm rock; the ladybird walks from Grandpa's hand to Sami's;
  the closing picture holds and the film stops.

The lesson (slow down and hold hands to walk at an older person's pace) is felt through the camera's speed and the
hand-in-hand walk, never spoken as a moral.

## 3. Benchmark

| Work | Learn | Do not take |
|---|---|---|
| Picture-book films for toddlers in the manner of quiet nursery adaptations (long holds, one action per shot) | pacing: open and close on a held picture; one thing moves at a time; reactions held 2 s | any character, design, melody or shot |
| The owner's reference picture (30 Nov) | warm low sun, soft shadows, foreground flowers out of focus, faces that read as open and happy | the girl, the elephant, the houses, the composition |

## 4. The memorable moment

S14 (frames 2353-2568): from behind the two as they take the last steps, the camera rises slowly over their heads
and the small red patch of the opening picture becomes a whole field of anemones filling the frame; Sami flings his
free arm wide. It sits at the emotional peak, after the three small discoveries, and is the only crane move.

## 5. Look

- **Light key** (`shots.json` `light`): `afternoon`, the storybook look's warm golden sun (36 degrees up, soft
  shadows, cool sky fill, warm ground glow), turned once for this film so it comes from up the hill and a little
  toward the camera side. The walkers climb toward it, so faces are lit in the side views. Fixed in the world for
  the whole film; no time change. Cost of the choice: in S14 (from behind them) the sun's glow shows in the sky,
  and in S9 and S11 (from up the path) the light comes from behind the camera's left shoulder.
- **Palette**: characters exactly the hex values of `cast.json` (kit specs `SAMI`, `GRANDPA`); grass and hill bands,
  path, anemone red `#f23a3a`, butterfly yellow `#ffd92e`, ladybird `#e8281e`. Red is saved for the flowers and the
  ladybird. Sami's sky-blue shirt is never staged against bare sky.
- **Lenses and camera height**: wides 28-35 mm, two-shots and mediums 40-50 mm, the feet 50 mm, the ladybird a
  35 mm lens at the leaf's height (so the two faces stay in the picture behind it). Camera at Sami's eye height (about 0.75 m) or lower, except S5 (over his shoulder, looking down the hill).
- **Screen direction**: the path climbs to frame right. Uphill is L>R in every side view; the camera stays on the -Y
  side of the path, which is Grandpa's right and Sami's side, so Sami is always nearer the lens when they walk hand
  in hand. Neutral shots: S5 (Grandpa head-on), S14 (from behind). Sami's run back down in S9 is the one real R>L
  travel and is the story.
- **Cast sizes** (`shots.json` `cast`): Sami 0.90 m, Grandpa 1.80 m (exactly twice; the toon kit's heights).

## 6. Shot list

Lives in `shots.json` (one source). Summary:

| Shot | Frames | s | Framing, lens, move | What happens |
|---|---|---|---|---|
| S1 | 1-192 | 8 | wide 30, locked | held hill, then the two walk in and stop |
| S2 | 193-384 | 8 | two-shot 50, locked | Grandpa points up; Sami turns to look, "o" |
| S3 | 385-552 | 7 | wide 32, pan | Sami bursts off like a little plane; the one fast pan |
| S4 | 553-744 | 8 | full 40 low, locked (three-quarter front) | he stops dead on a bump, turns round, small worry |
| S5 | 745-936 | 8 | over-shoulder 35 high, locked | far below, Grandpa climbs: stick, step |
| S6 | 937-1080 | 6 | medium 50, locked | Sami calls with cupped hands |
| S7 | 1081-1224 | 6 | medium 50 low, locked | Grandpa looks up, smiles, waves |
| S8 | 1225-1416 | 8 | close 50 ground, truck | feet and stick: step... tap |
| S9 | 1417-1632 | 9 | medium 45, locked then push | Sami runs back, takes his hand (the turn) |
| S10 | 1633-1800 | 7 | wide 35, truck | slow, slow, together |
| S11 | 1801-1992 | 8 | two-shot 40, locked (head-on, from up the path) | the butterfly at Sami's nose |
| S12 | 1993-2184 | 8 | insert 35 at ground level, locked | the ladybird on a leaf, faces soft behind |
| S13 | 2185-2352 | 7 | medium 40, locked | the bee in the flower; Sami giggles |
| S14 | 2353-2568 | 9 | wide 28, crane up | the red top (dissolve out) |
| S15 | 2569-2760 | 8 | two-shot 45, locked | on the warm rock: breathing out |
| S16 | 2761-2976 | 9 | medium-close 40 high, locked | resting; the ladybird walks from his hand to Sami's |
| S17 | 2977-3168 | 8 | wide 30, locked | closing picture, held 6 s, fade out |

## 7. Beat sheet

From `cues.json` (the timing source).

| Time | Frame | Picture | Sound |
|---|---|---|---|
| 0.0 s | 1 | fade up on the empty hill (held) | birds far, wind in grass |
| 2.5 s | 61 | the two walk in from the left | the walking tune begins; footsteps, stick taps |
| 9.5 s | 229 | Grandpa's point | sleeve rustle, one near bird call |
| 13.5 s | 325 | Sami looking up, "o" | a tiny bell |
| 18.0 s | 433 | the burst | a soft whoosh; the tune skips in eighths; running steps |
| 24.5 s | 589 | stops dead | skid on grass; the music stops |
| 26.4 s | 635 | turned round | shuffle; one held soft note |
| 31.0 s | 745 | Grandpa far below | stick, step, stick, step (soft, far) |
| 40.0 s | 961 | Sami calls | two soft bell notes (the voice comes later) |
| 47.5 s | 1141 | Grandpa waves | sleeve rustle; sparse plucks |
| 51.0 s | 1225 | step... tap | close stick taps and steps |
| 59.5 s | 1429 | Sami runs back | running steps downhill |
| 62.6-63.9 s | 1505-1535 | he reaches Grandpa | near-silence: only a breath of wind |
| 64.0 s | 1537 | the hands join | the tune returns, warm (first sound after the silence) |
| 68.0 s | 1633 | walking together | two sets of slow steps, a tap on every second step |
| 77.0 s | 1849 | they stop | the last steps settle |
| 78.0 s | 1873 | the butterfly lifts | a soft flutter; a light chime at his nose |
| 83.5 s | 2005 | the ladybird walks | a tiny tick |
| 92.5 s | 2221 | the bee | buzzing; Sami's wordless giggle |
| 100.5 s | 2413 | the top | wind over the top; the music opens up softly |
| 107.0 s | 2563-2574 | dissolve to the rock | |
| 109.0 s | 2617 | Grandpa breathes out | a long happy breath |
| 111.5 s | 2677 | Sami copies | a small breath |
| 119.0 s | 2857 | the ladybird crosses | a tiny tick; the tune on a single string |
| 125.0 s | 3001 | the ladybird flies off | a tiny flutter |
| 126.0 s | 3025 | still from here | the last note rings out |
| 131.0 s | 3145-3168 | fade to black, stop | |

## 8. Sound design

| Section | Ambience | Foley | Music |
|---|---|---|---|
| S1-S2 foot of the hill | far birdsong, soft wind | footsteps on grass, stick taps, sleeve rustle | slow walking tune, plucked string and harp |
| S3-S4 the run | same | quick light steps, whoosh, skid, shuffle | the tune skips in eighths, then stops dead |
| S5-S8 far apart | same, a little emptier | far then close stick-step | one held note, then sparse plucks in step-tap time |
| S9 the turn | wind only in the near-silence | running steps, a soft touch | returns warm at the hand-join |
| S10-S13 discoveries | birds, wind | two walks, flutter, chime, tick, buzz, giggle | the walking tune, slow |
| S14-S17 the top | fuller wind in flowers, far bees | breaths, ticks, a tiny flutter | opens softly; then a single string; the last note |

Near-silence before the turn: frames 1505-1535; the first sound after it is the tune's warm return at 1537. Sound
across a cut: the ambience runs under every cut, and the tune's return in S9 carries straight into S10.
Loudness target -16 LUFS, true peak at or under -1.5 dBTP. No voice (stage 10); no words in the picture.

## 9. Room for the voice

| Line (`en.json` film[]) | Shot | Quiet stretch (frames) | What keeps moving if it must run longer |
|---|---|---|---|
| f01 Morning on the green hill. | S1 | 13-59 | clouds and flowers; the walk-in can start later |
| f02 Sami, look. Red flowers, right at the top. | S2 | 233-303 | Grandpa holds the point; Sami blinks |
| f03 I'm going up! | S3 | 389-429 | Sami bounces on his toes |
| f04 Run, run, run! | S3 | 457-535 | the run |
| f05 Grandpa? | S4 | 643-683 | breathing, a blink |
| f06 Grandpa is far, far down the hill. | S5 | 785-895 | Grandpa climbing |
| f07 Come on, Grandpa! | S6 | 965-1017 | Sami bobbing on his toes |
| f08 Step... tap. Step... tap. I'm coming. | S8 | 1285-1385 | the step-tap |
| f09 Let's go together, Grandpa. | S9 | 1585-1631 | the held hands |
| f10 Slow, slow, together. | S10 | 1643-1723 | the walk |
| f11 A butterfly! | S11 | 1907-1945 | the butterfly |
| f12 Shh. Look... a ladybird. | S12 | 2023-2083 | the ladybird walking |
| f13 Buzz, buzz. A bee in a flower. | S13 | 2225-2295 | the bee wiggling |
| f14 Red! It's all red! | S14 | 2503-2557 | flowers sway |
| f15 Ahh. A warm rock. | S15 | 2619-2665 | Grandpa's breath |
| f16 Slow, slow... | S16 | 2791-2827 | the ladybird on his hand |
| f17 ...together. | S16 | 2833-2869 | the ladybird at the fingers |

Longest of the four languages (estimate from text length, not measured): Arabic and Hebrew lines run about as long
as English here; Danish f06 and f08 are the longest (about 3 s and 4 s spoken slowly). The stretches for f06 and f08
are 4.6 s and 4.2 s. Every stretch can be lengthened by holding the idle motion named in the last column.

## 10. Age rules answered

- Shot lengths 6-9 s, all inside 6-12 s; no exceptions. Film 132 s, inside 120-180 s.
- Cuts never closer than 6 s; every cut falls on a finished action except S3 (Sami running away, small and far:
  the run itself is the action). Reactions held 2 s (S2 Sami's "o", S4 after the turn, S11 after the butterfly).
- Opening held picture 2 s (frames 1-48, only clouds drift). Closing held picture 6 s (3025-3168), fade, stop.
- Nothing scary: Sami's worry in S4 is a small brow tilt, never fear; Grandpa is never hurried or out of breath;
  nobody touches the insects; the bee has no stinger and is round and friendly.
- One thing moves at a time in every locked shot (the plan staggers each action).
- No words in the picture; the lower fifth of each frame kept calm (grass or path) for captions.

## 11. Do-not-show list (this film)

The standing list in `.claude/skills/storytime-director/reference/review.md` section 2, plus:
- Sami holding, touching or picking the butterfly, ladybird, bee or a flower (look, do not touch).
- Grandpa's stick in his right hand, or the stick floating off the ground while he leans on it.
- Grandpa breathless, stumbling or in pain; Sami falling.
- Sami alone with no adult anywhere in the film's world for longer than one shot (S4 and S6 are answered by S5
  and S7 at once).
- The old autumn look: maple, brown leaves.

## 12. Risks, and what I am least sure of

- **The surfaces will change** (the owner's new look) after this plan; any shot whose framing depended on bold
  outlines to separate figure from ground must be re-checked once the new preset exists.
- **Walking on a slope** with the kit's hose legs: feet are placed on the ground by the height function, but the
  steepest part of the hill (about 13 degrees) is where S4-S9 happen.
- **Hand-holding** with mitten hands: the two hands are placed at one shared point; at close range (S9 push-in) they
  look like they touch rather than hold. The book's two-hands close-up (page 11) read as shapeless mittens at insert
  size, so S16 shows the hands inside a closer two-shot instead.
- **Render time**: the new look may cost more per picture than the cel look's 2-3 s; the time plan assumes locked
  shots are drawn once per held drawing (half the pictures).
