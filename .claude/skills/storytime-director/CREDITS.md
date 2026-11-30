# Credits and licences for this skill

## Lemo-Opuscar (the directing method)

The order of work, the treatment format (three structures, logline and arc, benchmark learn / don't-learn), the
model-sheet and storyboard steps, the sound rules (every action has a sound, three layers, silences before the turn,
sound across cuts), the camera and performance rules and the list of common failures are adapted from:

**Lemo-Opuscar by Lemomo (LemoLab)**, https://github.com/lemomo-ai/lemo-opuscar, commit
`8ca0dd805e214bcc1d30714cd5b9d21cc02a454b` (version 2.0.0): `DIRECTOR.md`, `TECHNIQUE.md`, `AGENTS.md`.
Licence of those guides: Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0),
https://creativecommons.org/licenses/by-nc/4.0/. **Changed**: rewritten in our own words, cut to what a children's
film drawn in Blender needs, and combined with StoryTime's age rules, style bible and render facts.

Basis for using them in a commercial project: the "ADDITIONAL PERMISSION FOR THE DOCS" in the library's `LICENSE`
lets the people working on a film "read, follow, copy and adapt the docs to make your own films (commercial and
client films included), and to include them, or versions you adapted, in the project files you deliver for that
film." It does not allow sharing the docs or adapted versions beyond those people and project files, selling them,
or putting them into a product or service. So:
- this skill stays in `.claude/skills/` as a working file of the StoryTime project;
- it is never copied into the site, the app bundle, a prerendered page or anything shipped to customers, and never
  published on its own.
The security and licence review of the library is in `docs/SKILLS.md`, section "Lemo-Opuscar".

## `scripts/storyboard.py`

Adapted from `core/render/sheet.py` of Lemo-Opuscar, which is MIT-licensed. The MIT notice is kept in the file's
header:

```
Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Our own

`validate.py`, `qc.py`, `splice.py`, the templates and the StoryTime rules were written for this project. The
flatten step of `splice.py` follows the fade and dissolve arithmetic of `studio/scripts/bakeoff/orchestrate.py`.
The working method (one timing file, shots as data, frame scans, cut strips, splice-only fixes, a separate QC pass,
a do-not-show list, plain reporting) comes from the owner's earlier successful video project.
