# Free 3D characters: the pilot (Maya, 5 Dec 2026) and the family (9 Dec 2026)

One approved cast sheet in, one rigged, textured, web-sized 3D character out. No money, no accounts, no online AI
service, no Google call: everything runs on this machine.

| Step | Script | Tool |
|---|---|---|
| 1. Cut the front and side views out of the sheet | `crop_views.py` | OpenCV colour key + rembg (open model, local) |
| 2. Lift the hanging arms away from the body in the front view | `apose.py` + `maya-arms.json` | plain picture editing (rotate, mend) |
| 3. Pictures to an untextured 3D shape, about 5 minutes on 4 CPU cores | `shape_local.py` | Hunyuan3D-2mv turbo, open weights, CPU |
| 4. Stand, thin, fit 20 bones, bind, paint from the sheet, export | `build_character.py` | Blender 5.2.5 headless |
| 5. Shrink for the web (about 0.8 MB) | `@gltf-transform/cli optimize --compress meshopt --texture-compress webp` | glTF Transform 4.5.1 |
| 6. Show and record | `src/lab/pilot3d*`, `capture.mjs` | the site's three.js stage, Playwright, ffmpeg |

Results: `qa/out/3d-pilot/` (comparison picture, stills, clip). Lab page: `/lab/pilot3d` in the dev server.

## The family (9 Dec 2026): the other eight
Same route, run for Sari, Amir, Lulu, Teacher Layla, Mama Hala, Baba Karim, Teta Widad and Jiddo Nabil:
1. `arms/prep.py` finds the front, three-quarter and side figures on each sheet and cuts them out (`crop_views.py`).
2. `arms/arms.py` holds the arm outlines, read off gridded and zoomed views (`arms/grid.py`, `arms/zoom.py`), writes
   `arms/<name>-arms.json` and lifts the arms (`apose.py`). Jiddo's walking stick is rubbed out here (it fought the rig).
3. `shape_local.py` once per character (about 5 minutes of CPU each, 7 GB).
4. `family_config.py` writes each build config (body proportions measured on the sheet + the shoulder points of
   step 2); `build_character.py` rigs and paints. New for the family: the side picture also paints ears, caps and
   skin on the sides of the head; hidden hair is filled from hair, not from the forehead; the back of the clothes
   takes the plain cloth at the sides of the front picture (no apron or buttons on the back); paper-coloured rims
   and off-figure samples never reach a head.
5. glTF Transform as before. Models: `src/family3d/models/<name>.glb`.
6. Gestures (`src/family3d/acting.ts`): idle, wave, dance, bow, cheer, clap, hug, jump, peek, spin, think, written once
   by bone name and replayed on all nine. No run (owner's wish).
7. `capture.mjs`: turn-rounds, gesture sheets, clip frames, and the still pictures in `src/family3d/stills/`
   (shown without WebGL). Run `capture.mjs <dev url> stills` again after a model or gesture changes.

**LICENCE: these nine models must be swapped for clean-licence ones before any Danish or EU launch.** The shapes come
from Hunyuan3D-2mv, whose licence excludes the EU, the UK and South Korea.

## What did not work
- Public Hugging Face Spaces (TRELLIS.2, Hunyuan3D-2.1) used anonymously through `gradio_client`: refused at once
  with "You have exceeded your ZeroGPU runs limit. Authenticate with a Hugging Face token". Every good image-to-3D
  Space runs on that shared GPU pool, so without an account there is no anonymous route from this machine.
- The Hunyuan texture step needs a graphics card. Colour is therefore projected from the approved sheet itself,
  which is also why the front looks so close to the sheet.
- A shape made from the sheet's own pose (arms touching the dress) welds the arms to the body: raising one drags the
  dress with it. Step 2 fixes that.

## Must be settled before any model made this way is published
- **Licence:** the Tencent Hunyuan 3D 2.0 Community License does not cover the EU, the UK or South Korea, and the
  site has a Danish edition. TRELLIS (MIT) has no such limit but needs a free Hugging Face account or a graphics
  card. Owner's decision (project rules 1 and 9).

## Scratch set-up (not installed in the project)
Python 3.13 venv: torch 2.9.1+cpu, torchvision 0.24.1+cpu, diffusers 0.32.2, transformers 4.49.0,
huggingface_hub 0.36.2, einops, omegaconf, trimesh, scikit-image, pymeshlab, opencv-python-headless, scipy,
rembg 2.0.69, onnxruntime. Code of github.com/Tencent-Hunyuan/Hunyuan3D-2 at commit f8db630 on PYTHONPATH (only
`hy3dgen.shapegen`). Weights: `tencent/Hunyuan3D-2mv` (`hunyuan3d-dit-v2-mv-turbo`) and `tencent/Hunyuan3D-2`
(`hunyuan3d-vae-v2-0-turbo`) under `$HY3DGEN_MODELS`. Checks are recorded in `docs/SKILLS.md`.
