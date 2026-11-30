# Craft: story, camera, acting, sound, rhythm

The directing know-how behind the order of work in `SKILL.md`. Adapted for StoryTime from the Lemo-Opuscar guides
(credits in `../CREDITS.md`), rewritten for films for children aged 2 to 8 drawn in Blender.

## 1. Shape the story before the pictures

- **One subject, one wish, one change.** A character wants something, something happens, the film ends somewhere
  different from where it began. A StoryTime film already has its story (the book); the film finds the few moments
  that carry it.
- **Open on something that is already happening, gently.** No logo, no title card, no empty seconds before the
  first real picture. For ages 2-3 the opening is a calm held picture with one thing about to move.
- **End with an echo.** Return to the opening place, show the whole scene, or let the character do again, right,
  what went wrong earlier. Then hold still and stop.
- **One memorable moment that only this film has**: a long held take, a scale reveal (the camera rising to show how
  small they are in the big garden), a transition made from the story's world (a page of leaves turning into the
  next scene, the window light becoming night). Put it at the emotional peak, not at the start.
- **Cut what needs explaining.** One clear gag a child reads at phone size beats three small ones. A detail the
  child must find to follow the story is a detail to remove (age 2-3 brief, section 5).
- **Three structures before choosing.** Write three short candidates (for example: one journey in a straight line;
  a before and after; a repeated beat that changes the third time; a search that ends in a find). Choose and say
  why. The first idea is often the cliché of the setting.

## 2. Benchmark

Before writing the shot list, name one or two works that set the bar for this story's kind of film: an animated
short, a title sequence, a picture-book adaptation. Write two lists:
- **Learn**: composition, pacing, how the camera behaves, colour and light logic, how the music is shaped.
- **Do not take**: characters, designs, melodies, specific shots, logos, type.
The owner's reference clip (`docs/film/STYLE-BIBLE.md` section 1) sets the look; slow its rhythm for our ages
(style bible section 7). A benchmark teaches grammar, never content.

## 3. Camera: every shot needs a reason

- Write the reason in the shot's `why`. "Because it looks nice" is not a reason; "the child should feel how small
  he is" is.
- Use real changes of framing across a scene (wide, then closer, then a reaction) and **at least three kinds of
  camera behaviour per film** (locked, slow push, slow truck, crane, focus pull). Within a shot, one move.
- **The subject fills at least a third of the frame height at key moments**, sits on a third, eyes in the upper
  third, with a readable silhouette. Our most common failure in reviews: the subject too small or pushed to the edge.
- **Lenses**: establishing wide 24-28 mm, medium 35-40 mm, close-up 50-85 mm with only the eyes sharp, macro insert
  about 100 mm. Camera at the eye level of the smallest character unless the shot's reason says otherwise.
- **Transitions belong to the film's world**: a dissolve between night pictures, a wipe made by a passing leaf, a
  match on a shape. Avoid default fades in the middle of a film; the fade from and to black is for the very start and
  end.
- **Depth staging** carries surprise safely: one thing sharp in front, the surprise soft behind, then a focus pull
  or a cut.
- Anything that follows a subject (camera aim, a focus target) is driven from the subject's real position in the
  scene, never from typed screen coordinates; otherwise it drifts when the camera moves.

## 4. Performance

- **Anticipation, action, follow-through** on every meaningful move: a small crouch before a hop, the hop, the
  settle and wobble after. Characters change feeling during a shot; they do not slide across it.
- **Blend poses with keys and easing**; never switch a pose in one frame (except a deliberate comic pop, and not
  at all for ages 2-3).
- **Hold reactions**: 2 s at ages 2-3, 1 s at 4-8 (style bible section 8). Small children need time to see a face.
- **Check expressions at final size**, eyebrows above all: "worried" and "cross" are one tilt apart, and a cross
  face is not allowed.
- **Held props sit in the hands**, between the palms; a hand-over moves from one hand to the other; a rolling thing
  turns by distance divided by radius.
- **Step through key actions** at 0.2 s intervals, enlarged (render a strip of the action at preview quality).
- Each character repeats its **signature gesture** from `cast.json` `manner`.

## 5. Sound is half the film

- Every visible action has a sound, in the right material.
- Three layers: ambience, foley, music. Duck the music under key foley.
- At least one real near-silence before the turn; the first sound after it is one of the most important in the
  film.
- Carry at least one cut with sound: the next scene's ambience starting a moment before the cut, or the last scene's
  sound running over it.
- Score with instruments that fit the story's world (a plucked string for a walk up a hill, soft bells for night);
  avoid generic piano and strings.
- Keep the quiet stretches for the voice clear: ambience yes, busy foley no.

## 6. Rhythm: the timing comes first

- Write `cues.json` before animating. The picture follows the timing file; a script checks it.
- **Vary the pace** inside the age limits: one clear speeding-up or slowing-down, and one breath (a long held take).
  A film at one even speed feels flat even to small children.
- One action, one sound, one cut; do not cut on every beat. Leave time to see.
- **Pace for the viewer.** Fast means fewer things on screen, not shorter shots than the age allows.

## 7. Failures seen most often

From the Lemo-Opuscar guides and our own reviews:
- The subject too small, too far, or against the frame edge.
- Too dark to read on a phone, or a colour on the same colour (brown hedgehog on brown earth: separate with a rim
  light or a lighter ground).
- A gag or a reaction too fast to understand.
- A black or blank frame at a transition.
- An effect (a focus target, a light) that does not follow the subject once the camera moves.
- Characters that read as creepy: dead eyes (no catch light, iris too small), teeth, stiff faces, eyes that do not
  look at anything. The owner rejected an earlier film for this.
- A 3x3 tiled frame or a contact sheet leaking into the film; a frame from the wrong shot after a patch.
- Fixes sent before every patch frame had finished rendering.
