# The separate QC pass, the do-not-show list, the report

## 1. Why a separate pass

The person who built a film sees what they meant, not what is there. After the builder says the film looks right,
a **fresh helper on Sonnet** who did not build it checks it. It gets only: the MP4, `TREATMENT.md`, `shots.json`,
`cues.json`, the QC folder, and this page. It writes `qa/out/film-<id>/review.md` and changes nothing itself.

## 2. The do-not-show list

Standing list for every StoryTime film. The film's `TREATMENT.md` adds its own lines (a prop that must never be in
a certain shot, an earlier design that must not come back).

Never in any frame:
- Letters, numbers, signs, logos, writing on clothes or objects, watermarks, frame counters, debug overlays, axis
  gizmos, a stray default cube, a camera or light object visible in shot.
- Teeth; eyes that glow, are red, or have slit pupils; eyes without a catch light (dead eyes); eyes that look at
  nothing.
- Looming shadows; anything hunting, chasing for real, falling or hurt; a dark enclosed opening filling the frame;
  angry or sneering faces; tears.
- A child eating choking foods (whole grapes, nuts, popcorn, hard sweets) or holding chicks, reptiles or rodents.
- Any asset from the old build: the old Sari model, the old paintings, film clips or hero picture; the old autumn
  look (maple, brown, leaves as the brand).
- Anything copied from a benchmark or the owner's reference clip: its characters, shots, designs.
- Render faults: black or blank frames, a 3x3 tiled frame, a contact sheet, a frame from the wrong shot, a lost
  tile, fireflies (bright single pixels) on faces, hair or fur poking through a body, a limb through a prop, a
  character floating above the ground, a popping pose.

## 3. The checklist for the QC pass

1. **Scripts**: run `scripts/validate.py shots.json cues.json --strict` and `scripts/qc.py film.mp4 --out ...
   --shots ... --cues ...` yourself. Do not trust an earlier report.
2. **Strips at every cut**: open `cuts.jpg` (and `cuts-2.jpg` and on). For each cut: screen direction kept, eyelines
   match, sizes match the cast table, light key unchanged unless the timing file says so, nothing jumps.
3. **Contact sheet**: one picture a second. Go through the do-not-show list against it. Enlarge anything doubtful
   (extract the frame with ffmpeg at full size).
4. **Key actions**: for each action in `cues.json`, extract the frames from 0.5 s before to 0.5 s after at 0.2 s
   steps, tile them with `scripts/storyboard.py`, and check the action reads (anticipation, action, settle) and lands
   on its frame.
5. **Age rules**: shot lengths, held reactions, held first and last pictures, one thing moving at a time (ages 2-3),
   no sudden brightness or loudness. The numbers are in `SKILL.md`.
6. **Watch once at full speed with sound**, on a phone-sized window if possible. Note anything that startles, rushes
   or drags, and every action without a sound.
7. **Write `review.md`**: each finding with the frame number, what is wrong, how serious (must fix, should fix,
   note), and what you did **not** check.

## 4. The report

For the owner (a physician who reads on an iPhone), through whoever started you:

```
The <story> film is <finished and checked | not finished>: <one line on what it is>.
<What is not done, plainly, or "Nothing is missing.">
Open it here: <link or file he can open on a phone>.

- Plan checked: validate.py, 0 errors, <n> warnings justified (<which>).
- Picture and sound checked: qc.py, <PASS>, <loudness> LUFS, <n> cuts looked at by eye.
- Separate QC pass: <done by a fresh helper, n findings, all fixed | not done>.
- Watched at full speed with sound: <yes | no>.
- Not verified: <list>.
```

Never write "done" for a step whose gate was not closed. If a check was skipped, say which and why.
