# BACKBONE MASTER PLAN (30 Nov 2026): everything the owner asked, in one order of work

Approved by the owner on 30 Nov 2026. This is the backbone every session follows. The 22 Nov plan is kept for history in `docs/archive/MASTER-PLAN-22nov.md`; where they differ, this one wins.

## Context
The owner asked for one master plan gathering every instruction he has given (in this session and others), so that no
session confuses or forgets anything. If something is unclear or contradicts something else, ask him; never decide
alone. Sources gathered by three reading helpers:
- every message he typed here (26–30 Nov);
- `docs/REQUESTS-ORGANIZED.md` (his 22 Nov list, A1–T5) and every project document, checked for status;
- his older sessions: the 12 Nov main and laptop sessions, the 15–16 Oct planning session, and the old branch notes.
Not read (too long to page): the main session from 10 Nov to 12 Nov 06:51, and the start of 15 Oct. His laptop files
`REQUIREMENTS.md` (R1–R32) and `ReOrg.txt` were never visible to us.
Rule when old and new instructions disagree: the later one wins, unless he says otherwise. Every such case is listed
in Part B so he can see it.

## Part A. How I work for him (standing rules, every session)
1. Chat in English. Result first in 1–2 plain lines. No programmer words. Never "done" without a check.
2. **Every reply ends with one suggestion that starts with an emoji** (his 30 Nov wish): something better, cooler or
   forgotten, related to the reply or not.
3. **Models (his 30 Nov split):**
   - Fable 5.2: the mastermind. Decisions and advice (`/advisor fable`, or a Fable reviewer), plus building 3D and
     animation for the website, such as the landing page.
   - Opus 5.5: the coder. Site building, scripts, picture and film pipelines, writing.
   - Sonnet 5.5: research, reading, reviews of text, research-type checks.
   - Haiku 5.5 swarm: tiny tasks such as checking each picture against its character sheet, screenshots, file checks
     and renaming.
   - Never `max` effort.
4. Kickoff message before big work (goal, checklist of everything he named, approach, model and cost, what I need),
   then start without waiting.
5. Ask first only for money or credits, accounts, deleting his data, publishing publicly, or "wait for my go". When
   instructions conflict or are unclear, ask him (30 Nov).
6. Evidence before done: screenshots at 390, 768 and 1440 px, tests, looked-at pictures and frames, and a fresh
   reviewer before reporting. Deliverables are links or files he can open on an iPhone.
7. The Google key lives only outside the project (scratchpad file or environment secret), never in git. Suggest he
   replaces it later via Network secrets, since it was pasted in chat.

## Part B. Decisions locked (date and source); a later one replaces an earlier one
| Topic | Decision now | Replaced earlier instruction |
|---|---|---|
| Ages | 2–3, 4–5, 6–8, by child-development research (22 Nov) | "3 to 12" (12 Nov) |
| Languages | Arabic, Hebrew, English, Danish, all complete (22 Nov) | "Arabic first, others wait" (12 Nov) |
| Digits | Western digits (123) in every language, Arabic included (12 Nov) | — |
| Pictures and films | AI allowed with his Google key: Nano Banana Pro for pictures, Veo for films (30 Nov) | "Claude only, from code, no Google AI" (12 Nov 17:09), which itself replaced "use my Google AI Studio" (12 Nov 13:00) |
| The look | The approved Nano Banana test: "perfect… save this for any future reference", accepted for the website (30 Nov). Files: `docs/previews/ai/a04-{sheet,p1b,p5,p9}.jpg`; style source `docs/film/reference/owner-style-30nov.jpg` | the SpongeBob direction and the code storybook look |
| Old AI art from the first build | **Bring all back** (30 Nov): his original hero picture, the old 3D Sari model, and the author's story paintings (restyled to the new look where needed) | rule 1 "stays behind" |
| Landing 3D figures | **Keep the code-built figures** (30 Nov) | — |
| Story characters | **A recurring family**: a small main cast across many stories, plus guests; stories rewritten where needed (30 Nov) | each story with its own cast (22 Nov build) |
| Game | **Parked until his notes** (30 Nov); characters are built so a game can reuse them | open world for ages 7–10 (12 Nov 11:43 and 13:00); patch.gg remix, "Wigglewide for now" (12 Nov 13:14 to 16:29) |
| Voice | ElevenLabs on a paid plan (free plan is not for commercial use); he chose "Alice", v4 model, warm storytelling tone (12 Nov) | Google voice (rejected) |
| Fable use | Mastermind and advisor, plus landing and website 3D and animation (30 Nov) | Fable for all films (26 Nov) |
| Films | Fast and cheap in bulk; "lower quality, it will work" (26 Nov) | 5-hour renders |
| Landing vs app | They must look like two different things; the shelf lives inside the app; premium, not cheap (12 Nov) | — |

## Part C. The steps (backbone order)
Each step ends with its check, an update to `docs/HANDOFF.md`, a commit and push to `claude/friendly-hamilton-dsakt5`,
and a short report to him with something to open.

**Step 0. Save this plan in the project (Opus low; Haiku for file checks).**
- Replace `docs/MASTER-PLAN.md` with this backbone; keep the 22 Nov plan as `docs/archive/MASTER-PLAN-22nov.md`.
- Add to `docs/REQUESTS-ORGANIZED.md` a section "Earlier requests (15 Oct, 12 Nov) not in the 22 Nov list". It
  covers:
  - the landing vs app split, and the shelf inside the app;
  - the original hero picture;
  - the UI libraries he named (gluestack receipt printing, Lightswind, bencho, MotionSites), three.js and GSAP
    scrolling;
  - a choice of Arabic fonts, and Western digits;
  - a faded edge between picture and words on the page;
  - phone, tablet and laptop support;
  - a test checkout that prints a receipt;
  - the impeccable and Emil Kowalski skills;
  - screenshot-to-code;
  - his wish to be re-asked about the "3D characters in an immersive site" direction;
  - the sub-session system;
  - "attack the whole build".
- `docs/OWNER-PREFERENCES.md`: the emoji suggestion rule, the model split, the approved look, and the Part B table.
- `CLAUDE.md`: rule 1 (old AI art may return), line 4 ("code-made film"), and the model line, all to match Part B.
- Copy the four approved pictures to `docs/film/reference/approved-look-30nov/` as the standing reference.
- Check: a fresh reader confirms every row of Part B and every request in his message list appears somewhere.

**Step 1. The recurring family (Fable decides with him; Opus writes; Sonnet reviews each language).**
- Propose the main cast (for example, a family of 4–6 with a grandparent, plus 2–3 friends and a pet), each with a
  Nano Banana character-bible sheet in the approved look. **He approves each face once.**
- List which of the 45 stories change cast and which keep guest characters. The lessons and plots stay; names and
  people change. Rewrite in four languages, then the same mechanical checks (`storytool.py check`,
  `tests/content.test.ts`) and a review per language.
- The author's story is untouched (rule 3).

**Step 2. Picture pipeline (Opus builds; Haiku swarm checks).**
- Build on `scripts/nanobanana.py`: prompt templates per story page from the story files' art notes, always sending
  the character-bible sheets and the approved pictures as references.
- No words in pictures. A calm area for text. The page shape matches the reader. Retry rules for drift.
- A Haiku checker compares each picture with the bible (face, clothes, size, no text) and flags misses for redraw.
- Pilot: one full book of 11 pages, read in the real reader on the preview at phone size.
- Then instruction pictures for activities (redo the style choice, L6, with Nano Banana) and book covers.

**Step 3. Films with Veo (Opus builds; Fable advises on directing).**
- Turn on billing only after his yes with a monthly limit. First measure the real price per second and quality.
- Retarget the `storytime-director` skill: keep TREATMENT, shots, cues, `validate.py`, `qc.py` and `splice.py`;
  replace the Blender render steps with Veo clip generation from approved key pictures.
- Captions stay outside the picture. Quiet stretches stay so the voice fits later.
- Pilot: one short film (30–60 s) for the pilot story, then the cost per minute for all 45.

**Step 4. Brand and landing page (Fable builds the 3D and animation; Opus builds the rest).**
- A brand that fits any story: name treatment, colours drawn from the approved look, and fonts. **Offer him 3 Arabic
  font styles to choose from.** Western digits everywhere.
- Landing visibly different from the app; the shelf only inside the app; premium and shorter (it was about 15 phone
  screens).
- Bring back his original hero picture. Keep the code 3D figures with their gestures and switcher, and add the old
  Sari model to them.
- Smooth scrolling with GSAP; MotionSites and the libraries he named as references.
- Sign-in, sign-up, plans and the honest research section stay. The impact graph stays a marked illustration until
  his papers arrive.

**Step 5. Old AI art returns.**
- Copy from `origin/laptop/landing-v2` with `git show`: the hero picture (original, not his modified version), the
  Sari model, and the author's paintings.
- Restyle with Nano Banana where they clash with the approved look. The author's text is never touched.
- Record each file's source and licence in the ownership pack.

**Step 6. Production of all books, activity pictures and films (Opus runs; Haiku checks; Sonnet spot-reviews).**
- Story by story, in batches of five, through Steps 2 and 3. Each batch is shown to him as a link.

**Step 7. Make every claim true again.**
- Credits page in four languages (`src/i18n/*/legal.ts`, "drawn in code… no AI").
- `docs/ownership/*` (AI output, Google terms).
- `docs/film/STYLE-*.md`, `docs/SKILLS.md`, the director skill.
- Editor briefs.

**Step 8. Open site faults (Opus).**
- Reader: Arabic Listen bar jump, word scrolled into view, seek bar mirrored, small-phone case, iPhone side safe areas.
- Library: picture-led for small children.
- Security items from `docs/reviews/stage4b2-review.md`: SECURITY DEFINER functions, trial race, GET unsubscribe,
  constant-time `CRON_SECRET`.
- Public cancellation form: limit and CAPTCHA.
- Icons, manifest, share picture.

**Step 9. Ready to ship (Opus; fresh Fable reviewer attacks everything).**
- Safari or WebKit, a real iPhone, VoiceOver, phone speed, Lighthouse.
- A whole-site attack review ("attack it in every way", 12 Nov), fixes, full tests, republish the preview.

**Step 10. Voice (after his yes to the paid ElevenLabs plan).**
- Pronunciation test per language first (Hebrew needs the newer model).
- Then narrator recordings and character voices, and films fitted to the voice.

**Step 11. Game: parked** until his notes.

## Part D. Things only he can do (none blocks Steps 0–2)
- Yes to a new Supabase project (EU; about $25 a month at launch).
- Domain and Cloudflare; email-sending account (Resend); Israeli payment company, business registration and receipts.
- Prices; business details; lawyer review (`docs/legal/LAWYER-PACK.md`); the author's signed permission.
- A native reader per language; his research papers; the paid ElevenLabs plan; billing on and a limit for Veo.
- Replace the pasted Google key with one in Network secrets when he is at a computer.

## Part E. Questions still open (I ask, I do not decide)
1. Should Sami and Grandpa, whom he approved, be the core of the recurring family?
2. How many of the 45 stories may be rewritten for the family: all, or only where it fits?
3. Which file is his "original" hero picture? The old branch has `assets-src/reference-ui.jpg` (the reference) and
   `assets-src/hero.jpg` (modified). I show both and he picks.
4. Is non-Google AI on a rented graphics card allowed (character training, cheaper video)? Only needed if Veo costs
   too much.
5. Veo budget: a monthly limit once the price is measured.

## Verification of this plan
- Every one of his 18 messages here and every quoted 12 Nov and 15 Oct message maps to a row in Part B, a step in
  Part C, an item in Part D or a question in Part E. A fresh Sonnet reader checks this mapping and lists any gap.
- After Step 0: `CLAUDE.md`, `MASTER-PLAN.md`, `OWNER-PREFERENCES.md` and `REQUESTS-ORGANIZED.md` agree with Part B.
  Grep finds no stale "code-made"/"no AI" claims in the rule files.

