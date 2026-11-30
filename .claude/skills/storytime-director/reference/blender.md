# Building a film in Blender on this machine

Facts measured on this project's machine (26-27 Nov 2026): Blender 5.2.5 LTS at
`/home/user/tools/blender-5.2.5-linux-x64/blender`, Cycles on 4 CPU cores, 15 GB memory, **no graphics card**.
Full measurements: `docs/film/bakeoff/TECH-NOTES.md`. This page is the short version a director needs.

## 1. The frame-loop contract

The pattern is `src/studio3d/bakeoff/common/harness.py` (read its top comment):
- A film's scene code defines `build_shot(ctx)` and calls `harness.main(build_shot)`.
- For each shot the harness starts from an **empty Blender file** and passes a `ctx`: shot id, `first`, `last`,
  `render_first`, `render_last`, the `sync` frames, quality (`final` or `preview`), size. `build_shot` builds
  everything that shot needs, keys the animation in **whole-film frame numbers**, sets camera and render settings.
- The harness then sets size, PNG output (RGB, 8-bit) and the CPU device (it also forces
  `render.compositor_device = 'CPU'`), and renders the requested frames to `OUT/<shot>/fNNNN.png` through a
  temporary name, skipping frames already present and valid. `--frames all | gate | 168 | 109-204 | 168,492,600`.
- The bakeoff copy reads its shot table from the fixed path `docs/film/bakeoff/shots.json`. For a story film, copy
  the harness next to the film's code and point its `SHOTS_FILE` at `docs/film/<id>/shots.json` (do not edit the
  bakeoff's shared copy). The extra fields our template adds are ignored by it.
- Frame N of the film starts at (N - 1) / 24 s of the sound: the same rule in `cues.json`, the sound code and the
  scripts.

Command (one shot per process, low priority, in the background for anything over a few minutes):

    nice -n 19 /home/user/tools/blender-5.2.5-linux-x64/blender -b --factory-startup --python-exit-code 1 \
      --python src/studio3d/films/<id>/film.py -- --out studio/out/<id>/render --frames all --shots S3 \
      --quality final --res 1280x720

Rules that keep renders repeatable:
- **Same code, same pictures.** Seed every random choice. A frame must not depend on which frames were drawn before
  it: films are drawn shot by shot and may be stopped and resumed.
- Simulation zones and cloth only give the same result when every frame is stepped in order in one process
  (`harness.main(..., sequential=True)`); avoid them unless needed.
- **One Blender at a time** on 4 cores; a second low-priority (`nice -n 19`) one does not slow the first but gains
  nothing either.
- Never kill a render you did not start. Never start the same frames twice while a render runs.

## 2. Blender 5.2 traps (older tutorials are wrong here)

- EEVEE and Workbench **crash** headless here (no EGL). Only Cycles renders.
- A compositor node group with `compositor_device = 'GPU'` (the factory default) crashes; set `'CPU'`.
- Compositor: `scene.compositing_node_group` with a `CompositorNodeTree`; output through a `NodeGroupOutput`.
  `scene.node_tree`, `CompositorNodeComposite` and `CompositorNodeMixRGB` do not exist. Glare settings are input
  sockets.
- Principled BSDF inputs are `Subsurface Weight`, `Specular IOR Level`, `Transmission Weight`, `Coat Weight`,
  `Sheen Weight`, `Emission Color` / `Emission Strength` (no `Subsurface`, `Specular`, `Sheen`, `Emission`).
- Missing shader nodes: `ShaderNodeSeparateRGB`, `ShaderNodeCombineRGB`, `ShaderNodeTexMusgrave`,
  `ShaderNodeBsdfVelvet`. Use `ShaderNodeSeparateColor`, `ShaderNodeCombineColor`, `ShaderNodeBsdfSheen`.
- Hair: `bpy.data.hair_curves.new(name)`, `hc.add_curves([...])`, positions via `position_data.foreach_set`, make the
  `radius` attribute yourself.
- Persistent data is `scene.render.use_persistent_data`. Engine name `'BLENDER_EEVEE_NEXT'` is rejected.
- AgX looks need the full name (`'AgX - Punchy'`).
- Every start prints "CUEW initialization failed": harmless.

## 3. What a picture costs (synthetic test scene, 1280x720, 16 samples, denoised)

| Scene | s per frame |
|---|---|
| Ball and ground, no fur, no grass | 8.5-10 |
| + 60,000 fur strands (hair shader) | 18 |
| Fur close-up filling the frame | 55-57 (32 with a Principled BSDF on the strands; 28 at 8 samples) |
| 100,000 grass blades | 37-40 (27 as tufts; 14-15 as tufts with a plain material and fast GI) |
| Grass + fur + night light | 53 (15 with tufts, Principled strands and fast GI) |

Lessons:
- Fur close-ups and single grass blades are where the time goes. Grass as merged **tufts**, a plain Principled
  material on blades and strands, `emission_sampling = 'NONE'` on materials that only glow a little, and fast GI cut
  the cost by three to four times.
- Denoiser quality `'BALANCED'` costs little more than `'FAST'` and less than the default `'HIGH'`.
- The 30-second hedgehog test film took about 30 s a frame at 1280x720 (5-6 hours for 732 frames) and 3-6 s at
  640x360 preview quality (57 minutes). A 2-3 minute film at full quality needs a cheaper look, rendering on twos
  for character motion, or the owner's yes to rented graphics cards (`docs/research/faster-films-26nov.md`).
- Predict before rendering: build time + frames x seconds per frame, per shot, from the key-moment test (step 6).

## 4. Existing code worth reusing

- `src/studio3d/blender/lib.py`: `lathe`, `ellipsoid`, `tube_path`, `sdf_mesh` with shape keys, `hair_curves`,
  `principled`, `hair_material`.
- `src/studio3d/blender/hill.py`: `blade_mesh`, `instancer`, `build_sky_and_sun` (one sky for the light and another
  for what the lens sees).
- `src/studio3d/blender/shot_a04_hill.py`: easing helpers, `keys`, `blink`, `spring_track`, `leg_ik`, a camera with a
  tracked target, a focus pull, `render_settings`. Copy from it; importing it reads the command line and loads the
  rejected human characters.
- A toon look may exist in `src/studio3d/toon/` (another helper's work; check `docs/HANDOFF.md` before relying on it).
- Sound: `src/audio/sfx.ts`, `src/audio/mix.ts` (`mixCues`, `loudness`, `wav`), `studio/scripts/music.mjs`.
