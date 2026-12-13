# Handoff

## Stage 0 (Builder): app skeleton and carry-over

Status: DONE (22 Nov 2026), not committed by the Builder. Checks below were run on the final code.

- [x] Versions checked with `npm view` on 22 Nov 2026; exact pins in package.json
- [x] Stack: Vite 8.3.8, React 19.3.1, TypeScript 7.0.2 (strict), Tailwind 4.3.5, React Router 8.5.2 framework
      mode (`ssr: false` + `prerender`), GSAP 3.15.1, three 0.187.0, @react-three/fiber 9.8.2, drei 10.7.9,
      zustand 5.1.0, Vitest 5.1.1, @playwright/test 1.63.0
- [x] Routes, pre-rendering, lang/dir/canonical/hreflang (25 pages pre-rendered: `/` + 6 pages × 4 languages)
- [x] Typed dictionaries in `src/i18n/<lang>/<feature>.ts`; a missing key fails `tsc` (tested by deleting one)
- [x] Carry-over copied and adapted: every file in `docs/CARRY-OVER.md`
- [x] Lab pages `/lab/curl`, `/lab/kit`, `/lab/shelf` run (dev server only)
- [x] Scripts `dev`, `build`, `preview`, `typecheck`, `test`, `e2e`
- [x] Checks: typecheck clean; 17 unit tests pass; build passes; 18 e2e tests pass (phone 390 and desktop 1440,
      Chromium); screenshots in `qa/out/` looked at

### How it fits together
- `site.config.ts` reads `BASE_PATH` (preview `/StoryTime/next/`, launch `/`), `SITE_ORIGIN` (canonical host;
  placeholder default is the GitHub Pages host, set it for launch), `NOINDEX=1` (preview), `LAB=1`.
- `src/routes.ts` is the URL map. `src/seo/paths.ts` lists the pre-rendered paths and builds hreflang.
  Public URLs always end in `/`. `/` is a language picker whose inline script redirects by browser language
  (fallback Arabic) before paint.
- `/:lang` layout (`src/routes/lang.tsx`) loads that language's dictionary chunk: `loader` at build time,
  `clientLoader` in the browser. Pages read it with `useLang()`.
- `/:lang/app/*` is client-only (SPA fallback), `noindex`, with no sign-in check yet.
- `scripts/postbuild.mjs` lays `build/client` out exactly like the URL space (React Router puts pages under the
  base path but assets at the root; this fixes it) and writes `__spa-fallback.html`, `404.html`, `.nojekyll`.
  Deploy = copy `build/client/<BASE_PATH>/`. `npm run preview` serves it (run with the same `BASE_PATH`).

### Notes for the next builder
- WebKit is NOT installed under /opt/pw-browsers (only Chromium): the Safari/iPhone e2e project switches itself on
  only where a WebKit build exists. Do not run `playwright install` here.
- Global Playwright is 1.63.0; `@playwright/test` is pinned to 1.63.0 to match the installed Chromium.
- GitHub Pages only honours the `404.html` at the site root (`/StoryTime/404.html`, the old site). For the preview,
  client-only app URLs opened directly will 404 unless that root file is also the new SPA fallback; links inside
  the app work. Cloudflare at launch: serve `__spa-fallback.html` for unknown paths.
- React writes `hrefLang` in camel case in the HTML. Valid (HTML attribute names are case-insensitive) and read
  correctly by browsers and Google; grep with `-i`.
- The curl engine kills its WebGL context on `destroy()`: always give a new engine a new `<canvas>` (see
  `src/lab/curl.tsx`); React's development double-mount otherwise breaks it.
- Kit puppets still default to the Moon bubble helmet: pass `{ helmet: false }`.
- `studio/scripts/render.mjs` and `sheet.sh` need the Stage 3 studio page (`window.__film`); `music.mjs` and
  `qa.mjs` were run and work.
- No fonts are bundled (system fonts); the container renders Arabic and Hebrew with DejaVu. Fonts are a Stage 2
  brand decision.
- Lab pages carry a few English-only labels on purpose: they never ship.

## Stage 4, part A (Builder): data layer, accounts, onboarding, plans and access

Status: DONE for part A (22 Nov 2026). Not committed by the Builder.
Final checks on the final code: `npm run typecheck` 0 errors (whole project); `npm test` 65 pass (25 database,
13 rules, 12 local backend, 15 from Stage 0); `npm run e2e` 40 pass (20 tests x phone 390 px and desktop 1440 px,
Chromium; the build runs first and passes); 20 phone screenshots in `qa/out/stage4a/` looked at, faults fixed
(stale error messages, Arabic punctuation around an example address, the seller line, email alignment in Arabic).
No fresh-context reviewer has looked yet: none could be started from this helper.

- [x] Migrations `supabase/migrations/` (3 files: tables; access rules and row-level security; flows) and the
      payment-callback edge function `supabase/functions/payment-callback/`
- [x] 25 database tests in `tests/db/` run the same SQL in PGlite (Postgres 18.6) with a Supabase stand-in
- [x] Data layer `src/data/` (types, pure rules, local backend, Supabase backend, payment adapter + test provider)
- [x] Dictionaries `src/i18n/*/account.ts`, `commerce.ts` (four languages, typed)
- [x] UI kit `src/ui/controls.tsx`, `Shell.tsx`, `SiteFooter.tsx`, `Banners.tsx` (plain, token-based)
- [x] Screens: sign-up, check email, confirm, sign-in, forgot/reset, onboarding, plans, checkout, test-pay, settings,
      parent gate, cancel a purchase, lock states, account deleted
- [x] Unit tests (rules, local backend), Playwright walk-throughs (parent + teacher, en + ar, 390 + 1440), states
      spec; screenshots in `qa/out/stage4a/`

### How it fits together
- `src/data/index.ts` `getApi()` picks the backend: Supabase when `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_PUBLISHABLE_KEY` are set at build time, otherwise the local test-mode backend (a banner says so).
  Each backend is its own lazily loaded chunk; sample story text lives only in the local chunk.
- `src/data/rules.ts` is the access logic in TypeScript, mirroring the SQL (`has_access_to_story`, trial, queued
  pass start, 14-day cancellation, fee cap). The local backend (`src/data/local/server.ts`) enforces it the way the
  database does. `src/data/local/seed.ts`: 9 published sample stories (3 trial per group) plus one cross-listed
  sample per group (locked during a trial) and one draft.
- Payments: `src/data/payments/`. The browser only creates an order (`create_order`, price from the database) and
  goes to the provider page (`/:lang/app/test-pay/` for the test provider). A pass is created only by
  `confirm_payment()` from the server callback (edge function; in local mode `LocalServer.handleProviderEvent`).
  The return page `/:lang/app/checkout/done/` polls the order. Each provider event is stored once.
- Session: `src/features/account/session.tsx` (provider in `routes/lang.tsx`). `routes/app/layout.tsx` guards the
  app: signed out goes to sign-in with `?next=`; not onboarded goes to `/app/welcome/`.
- Parent gate: `src/features/account/ParentGate.tsx` (6-9 x 11-19, typed digits; holds 10 minutes per tab) on
  settings, in-app plans, checkout and the signed-in part of "Cancel a purchase".
- Test clock (local backend only): localStorage `storytime.dev.clockOffsetMs` adds milliseconds to "now"; the
  e2e tests use it to jump past a trial or pass end.
- New public, pre-rendered pages: `forgot-password`, `cancel-purchase` (added to `src/seo/paths.ts`). Client-only:
  `auth/check-email`, `auth/confirm`, `auth/reset`, `auth/deleted`, `app/welcome`, `app/plans`, `app/checkout`,
  `app/checkout/done`, `app/test-pay`.

### Decisions taken (say if you disagree)
- Prices: none invented. Every price is null ("Price not set yet" + Placeholder tag); the test provider sells for 0
  and marks the order `price_was_placeholder`; a real provider is refused (`price_not_set`) until prices exist.
  No "best value" mark until there are real prices.
- One `children` table holds both a parent's child profiles (kind `child`) and a teacher's class (kind `class`,
  no children's names); the database enforces which kind each role may create. Up to 5 per account.
- Trial = the group's 3 `is_trial` stories, copied into `trial_items` at start, so later owner changes never take a
  story away from a running trial. One per account (no device check yet).
- Wrong password and "no such account" share one message (also after deletion); sign-up does say "email already
  used" (product checklist decision 15).
- Consents: written by the sign-up trigger from the form's metadata (terms version, adult, marketing ticked or
  not); later changes append rows (source settings / checkout).
- Deleting an account removes profile, children, progress, consents, trial and passes; orders and payments stay
  without a name (tax records). Open decision 8 (keeping a trial record) is NOT implemented: a deleted email can
  sign up again and get a new trial.
- Cancelling a pass ends access at once and records a refund request with the full amount; the fee (capped at the
  lower of 5% or 100 shekels) is left for the owner to set.

### Proven, and not proven
- Proven in PGlite (real Postgres): every row-level security rule and function named in the task (signed out, no
  trial, active trial on trial and non-trial story, expired trial, pass for right and wrong group, shared story,
  expired and cancelled pass, owner, isolation between accounts, roles, consents, duplicate callback, wrong amount,
  queued pass, 14-day window, locked author text, audit log, export, deletion).
- NOT proven: anything against a real Supabase project (none approved): GoTrue sign-up, email confirmation and
  reset links, its error codes as mapped in `src/data/supabase/index.ts`, PostgREST embedding, the edge function,
  and whether `delete_my_account()` may delete from `auth.users` there (if not, move it to an edge function).
- NOT built when part A ended (22 Nov): emails, receipts, change of email address, owner area, storage and short-lived
  media links, the real payment provider, rate limiting of the public cancellation form, Safari/WebKit runs.
  **Since built (status 9 Dec):** emails (built on Resend, proven with stand-ins; no real sending account connected yet), the purchase slip
  (5 Dec, "printing receipt"; a purchase confirmation, not a tax receipt: tax receipts come from the payment company),
  change of email address, the owner's area (parts B2). Still open: storage and short-lived media links, the real
  payment provider, rate limiting of the cancellation form, Safari/WebKit runs.

### Notes for part B
- The library list (`routes/app/library.tsx`) and story view (`routes/app/story.tsx`) are interim, marked on
  screen. Replace them; keep `AccessPanel`, `useAccess` and `getStoryContent` (it throws `locked`).
- `progress` and favourites: the `progress` table exists (per child, per story); no favourites table yet.
- Covers: `StorySummary.coverUrl` is always null; part B wires storage and signed links (`can_read_media()` exists).
- Owner writes go straight to tables under RLS (owner role); every content change lands in `audit_log`. Make an
  owner with SQL only: `update profiles set role = 'owner' where id = ...`.

### Review fixes (22 Nov 2026): what changed for everyone
- Fresh review and its fixes: `docs/reviews/stage4a-review.md` (section "Fixes"). New migration
  `20261122110000_review_fixes.sql`.
- **New tables, sequences and functions in `public` are closed by default.** Grant what each needs in your
  migration, and add each new callable function to the list in `tests/db/catalogue.test.ts` after checking it.
- Preview project setup: `update private.settings set allow_test_payments = true;` in SQL, and the payment-callback
  secrets `SITE_ORIGINS` (the site's origins) and `ALLOW_TEST_PAYMENTS=1`. Production leaves both off.
- A new terms version needs a row in `private.terms_versions` (a migration) or sign-ups and orders are refused.
- DB tests: `freshDb()` is set up like the preview project; `freshDb({ preview: false })` is production-like.

## Studio (2D): the flat-drawing art engine (Stage 3 art engine + first style test)

> **IN PROGRESS (second Studio job, 22 Nov 2026, evening): "figures with weight, views, light, animals, sound".**
> Done so far (not committed): `kit/core.ts` has `Pen` (a canvas path that remembers its points, so outlines get a
> stable hand wobble), layered shading, per-scene light direction, standing lamps (`Painter.lamps`), cast shadows
> that follow the light; `style/profile.ts` has `hand`, `shade.half`, `texture.follow` (all optional) and richer
> `MOODS`; `figure/rig.ts` solves the skeleton in depth (`Pose.spin` = which way the figure faces: front, three-
> quarter, side, back); `figure/draw.ts` and `figure/face.ts` draw every sheet from any side; `figure/walk.ts`
> has the walk cycles. Still to do when this note was written: actions sheet, animals, light sheet and bedroom,
> market street, sound and captions, the film shot, proofs, tests. If this note is still here, the job was cut
> short: run `npx tsc --noEmit`, then `node studio/scripts/export.mjs list` and carry on from the scenes.


Status: BUILT, proofs rendered and looked at (22 Nov 2026). Not committed. Provisional look, waiting for the
owner's reference cartoon. All drawing is code: no AI image tools.

### What exists
- **The look as data:** `src/studio/style/profile.ts`. A `StyleProfile` holds line weight and colour, the shading
  model, texture, exaggeration (head, eyes, hands) and palette rules; `MOODS` hold the light of a scene. `GOUACHE`
  is the provisional house look. `INK` exists only to prove that the look swaps without touching a figure
  (`--style=ink`). Tune the look here when the reference arrives.
- **The Painter:** `src/studio/kit/core.ts`. `shape()` is the one way a solid thing is drawn (contour, fill, paint
  texture, form shadow, lit edge, all from the profile). `castShadow`, `groundShadow`, `far(depth)` for air,
  `parallax`, `layer`, `held(t)` for drawings on twos, plus `track`, easing, `hopArc`, `limbPath`.
- **Character builder:** `src/studio/figure/`. `drawFigure(P, sheet, pose, opts)` draws any `Sheet`: five life
  stages, every hair style, top, bottom, shoe and extra of the contract. `pose.ts` (the `Pose`, in the figure's
  own proportions; `FACES`: 14 expressions), `rig.ts` (proportions and joints, pure maths), `face.ts`, `draw.ts`
  (hands: relaxed, point, count 2 to 4, open, grip with a held thing), `gestures.ts` (all 11 `GESTURES`).
- **Animals:** `src/studio/animals.ts` (cat, dog, bird, sheep, fish; re-colourable coats).
- **Places and props:** `src/studio/places/nature.ts` (sky, sun, moon, stars, clouds, rain, hills, ground, grass,
  path, sea, surf, tree, bush, flower, leaf spray, pot plant), `things.ts` (house, fence, stone wall, stall,
  bunting, room, window, sun patch, rug, table, chair, bench, shelf, bed, lamp, fruit, bread, melon, bowl, cup,
  basket, crate, ball, block, teddy, kite, toy car, bucket, book, open book, watering can, umbrella, clock,
  pinned drawing), `places.ts` (garden, kindergarten corner, bedroom at night, market street, sea shore, hills).
- **Cast:** `src/cast/cast.ts`, 13 sheets (teacher, mother, father, two grandparents, four children, two
  toddlers, two teenagers). `src/cast/sheet.ts` gained one optional field, `extraColors`.
- **Scenes:** `src/studio/scene.ts` (a scene is a pure function of time; `words` = real text over a book page,
  `captions` = film captions, also written as WebVTT), `src/studio/mount.ts` (canvas + HTML text; mirrors the
  layout for Arabic and Hebrew, never the art; `page: 1|2` shows one page of a spread as a phone does),
  `src/studio/scenes/` (`spread-oranges`, `shot-tower`, `cast-sheet`, `gesture-sheet`, `face-sheet`, `places`,
  `loop-clap`).
- **Export:** `studio/scripts/export.mjs` (`list`, `still`, `sheet`, `video` shot by shot, `loop`), through the
  Studio's own page (`studio/index.html`, `studio/main.ts`, `studio/vite.config.ts`), so a render never depends
  on the app's routes. `studio/scripts/proofs.sh` renders the whole style test.
- **Lab pages:** `/lab/kit` (character builder: any sheet, any gesture, either profile) and `/lab/studio`
  (every scene with its text and captions, four languages). Route added in `src/routes.ts` (`lab/studio.tsx`).
- **Tests:** `npx vitest run --config studio/vitest.config.ts` (12 tests: rigs, every gesture on every sheet at
  every drawing, pose blending, the export script end to end).
- **Removed:** `kit/people.ts` (three hard-coded puppets), `kit/world.ts` (Moon set leftovers), the old palette.
  `kit/stage.ts` was rewritten for the builder (`blinkAt`, `addHops`, `addWalk`, `smoothBends`, caption phrases).

### The proofs (qa/out/studio/)
- (a) `spread-oranges.png`, `spread-oranges-ar.png`, `.webp` in four languages, `spread-oranges-page1-390.png`,
  `spread-oranges-ar-page1-390.png`, `spread-oranges-he-844.png`
- (b) `shot-tower.mp4` (10 s, 24 frames a second, characters on twos), `shot-tower-ar.mp4`, `shot-tower-sheet.jpg`,
  `shot-tower-390.jpg`, captions `shot-tower.<lang>.vtt`
- (c) `cast-sheet.png` (and `cast-sheet-ink-profile.png`: the same sheet under the second profile)
- (d) `gesture-sheet.png`; extra: `face-sheet.png`, `places-sheet.jpg`, `loop-clap-loop.mp4`

### How to run
- `node studio/scripts/export.mjs list` · `… still spread-oranges --lang=ar` · `… video shot-tower`
- `bash studio/scripts/proofs.sh` (about five minutes) · `npm run dev` then `/lab/studio`

### Checks run (22 Nov 2026)
- `npx tsc --noEmit`: 0 errors in the whole project. `npx vitest run --config studio/vitest.config.ts`: 12 pass.
- Every proof was rendered and looked at as an image, the film as a 12-frame contact sheet and at 390 px, the
  book page at 390 px in English and Arabic, the cast sheet at 390 px. `ffmpeg` found no black or frozen stretch.
- Three rounds of faults found and fixed (hair covering faces, hands hiding faces, elbow loops, tree drawn as
  discs, sitting pose, caption over a face, text wash larger than the words, export ignoring the 2x scale).
- `/lab/studio` and `/lab/kit` opened in the dev server at 390 and 1440 px with no page errors.

### What is still weak (honest list)
- It reads as a well-made digital paper-cut, not as a hand-painted book: edges are too even, there is one form
  shadow per shape and no brushwork that follows form. This is the ceiling the master plan names (risk 1).
- Figures face the viewer (front, three-quarter by sliding the face, and back). There is no true side view, so
  walking across the picture, kneeling and bending down to a child are faked or missing. `addWalk` is written
  but not yet judged in motion.
- A bow and a seated figure are foreshortened by rule of thumb; hands at rest are mittens; fingers cannot curl
  round anything except through the grip shape.
- Night and lamp light only tint the picture: a lamp does not light what is near it (the bedroom is the weakest
  place). Rain, moon and stars exist but are not proven in a scene.
- Animals have one view each and little acting (no walk cycle judged, no turned heads).
- Street houses are plain; the market needs people and goods to feel alive.
- Arabic and Hebrew are set in the container's fallback font (DejaVu Sans): correct, mirrored, but not beautiful.
- The film has no sound yet; the wobble is physics by formula, not by feel.

### What the next Studio job should do first
1. Tune `GOUACHE` against the owner's reference cartoon (line, shading, head size, palette) and re-render
   `bash studio/scripts/proofs.sh`: nothing else needs to change for a new look.
2. Add the side view (profile head, walking legs) to `figure/`, then the walk, run, sit-down and pick-up shots.
3. Start the shot library (about 40 reusable shots): each is a small function like `scenes/shot.ts`.
4. Local light: a lamp or window pool that re-draws what stands inside it under a warmer mood.
5. Three instruction-picture styles for the owner to choose from (Stage 3), using `loop-clap` as the base.

### Notes for the next Studio job
- Never leave a bare `cat >` without input in a shell command here: it hangs the session.
- The sample story lines in `spread-oranges` and `shot-tower` are StoryTime's own test text, not a story.
- The container has no Arabic or Hebrew book font (DejaVu Sans is used); the text is real HTML, so the Stage 2
  fonts drop in through `mount.ts` (`LATIN`, `ARABIC`, `HEBREW`).
- CDP screenshots ignore the device scale unless `clip.scale` is set: the export script sets it.
- This file is shared with other helpers: if this section goes missing, a copy of it is the comment block at the
  top of `studio/scripts/proofs.sh`'s neighbour `studio/README-HANDOFF.txt`.

## Stage 4, part B2 (Builder): the owner's area and the emails

Status: DONE for what can be proven here (22 Nov 2026). Not committed by the Builder.
Final checks on the final code: `npm run typecheck` 0 errors (whole project); `npm test` 258 pass in 21 files (mine:
`tests/owner-data.test.ts` 13, `tests/emails.test.ts` 85, `tests/email-schedule.test.ts` 15,
`tests/email-preview-files.test.ts` 1, `tests/db/owner-emails.test.ts` 11); `npm run e2e` 56 pass, 2 skipped (build
included; mine: `e2e/owner.spec.ts` 8 at 390 and 1440 px, `e2e/emails.spec.ts` 1). Screenshots in `qa/out/stage4b2/`
(owner screens phone + desktop, `emails/` 38 phone-width emails in Arabic and English) were looked at; faults fixed:
emails laid out at 980 px on phones (viewport tag added), links and file sizes scrambled inside Arabic sentences
(direction isolates), cramped "where the words sit" chooser on phones, a heavy repeated "where is this file from"
question (now folded), language codes in the change history, preview labels not in the previewed language.
No fresh-context reviewer has looked yet (none can be started from this helper).

- [x] Packages: `react-email` 6.11.8 and `@react-email/render` 2.2.0 (pinned, at least two weeks old, read first,
      installed with `--ignore-scripts`; recorded in `docs/SKILLS.md`). No Resend SDK: its HTTP API is called with fetch.
- [x] Owner data layer `src/features/owner/data/`: `api.ts` (interface), `rules.ts` (gaps, sign-off fingerprints,
      publish rule, trial limit, upload limits and content sniffing), `local.ts` (localStorage + IndexedDB files),
      `supabase.ts` (owner_* SQL functions, private `content` bucket, signed links), `preview.ts` (owner story ->
      the family `StoryContent`).
- [x] Migration `supabase/migrations/20261122100300_owner_emails.sql` (new file; earlier ones untouched): publish
      languages, sign-off fingerprint, publish guard and trial-limit triggers in the database, owner_story /
      owner_save_story (one transaction, writes only real changes) / sign-off / publish / dashboard, email_log dedupe
      key, email_suppressions, consent source "email-link", email_audience / email_new_stories (service role only),
      storage bucket + policies (guarded: skipped where storage does not exist, as in PGlite).
- [x] Screens `src/routes/app/owner/` (layout, stories, editor, preview, dashboard, changes), words in
      `src/i18n/<lang>/owner.ts` (type `src/i18n/owner-schema.ts`, loaded only in the owner's area). "Owner's area" tab
      in the app nav for the owner only; the owner skips family onboarding (two small edits in `routes/app/layout.tsx`).
- [x] Emails `src/emails/`: 19 templates x 4 languages (`copy/<lang>.ts`), one layout, `render.tsx` (HTML + text),
      `send.ts` (interface, Resend transport, memory), `preview-transport.ts` (writes to disk), `schedule.ts`
      (who is due what), `unsubscribe.ts`, `webhook-verify.ts`, gallery `/lab/emails` (dev only).
- [x] Edge functions (NOT DEPLOYED OR RUN): `auth-email-hook`, `email-reminders` (event emails + reminders + news,
      every 5 minutes by pg_cron), `email-events` (Resend bounces/complaints), `email-unsubscribe`; shared code in
      `_shared/mail.ts`; `npm run emails:bundle` builds `_shared/emails.mjs` (git-ignored) from `src/emails/server.ts`.
      The bundle was built and rendered an email, scheduled and verified links in Node; never run in Deno.
- [x] `docs/emails/REVIEW-NOTES.md`: the lines a native editor should check.

### How it fits together
- Owner role: checked by `LocalOwnerServer` on every call (local) and by `is_owner()` in every owner_* function and
  row-level security (Supabase). The screen check in `layout.tsx` is a courtesy. Make an owner: local, set
  `profiles[id].role = 'owner'` in localStorage `storytime.local.v1` (see `e2e/owner.spec.ts` signInAs); Supabase, SQL.
- Publishing: every target language complete (title + every page's words) and signed off on its current content; a
  picture on every page; an age group. "Only these languages" stores `published_langs`. The author's story is
  Arabic-only, its Arabic words and page list cannot change (`text_locked`), pictures and layout can. Editing a
  published story is live at once (the editor says so). Film and activity gaps are shown but do not block.
- Page layout is stored as `pages.layout = { key, zone }`; `zone` is the content/SCHEMA.md zone. The family reader on
  Supabase (part B1) does not read it yet.
- Emails: service emails never carry an offer; news only with consent, `פרסומת` first in the subject in every
  language (lawyer question 5), one-click unsubscribe (link + RFC 8058 headers). Quiet hours 21:00-08:00 Israel time
  for reminders and news; event emails go at once. Each email has a dedupe key claimed in email_log before sending.
  Business details, support address and prices show the site's visible placeholders until set.

### Decisions taken (say if you disagree)
- One film file and one caption file per language (the voice differs per language).
- Sign-off is per language and expires when that language's words, film or captions change.
- Uploaded files are checked by their first bytes, not their name; limits: pictures 10 MB, step pictures or loops
  20 MB, films 500 MB (the Supabase free plan allows 50 MB per file), captions 512 KB (.vtt only).
- Every file asks "where is it from" (made by us / made in the Studio / someone else + who + permission), stored in
  `media` for the ownership pack.
- Event emails (welcome, trial started, purchase confirmation, cancellation, refund) are sent by the same job as the
  reminders, so the payment callback (part A) did not need changing.

### Not built, not proven
- NOT RUN anywhere real: Supabase owner functions over PostgREST, storage uploads and signed links, every edge function,
  Resend sending, the auth hook's link format, pg_cron. The SQL itself is proven in PGlite.
- Account-deleted email: FIXED by the fresh review (docs/reviews/stage4b2-review.md): `delete_my_account()` now
  queues it in email_log with the address and language captured first; the email job sends it. Not run in Deno.
- Contact-reply email: template exists; the contact form and the owner's inbox are not built.
- Owner's area: processing cancellations and refunds, editing prices, reading contact messages (product checklist 20)
  were not part of this task. Story deletion is not offered. Two-step sign-in for the owner not built.
- Test mode: stories made in the owner's area are seen in its preview but not in the family library (that reads
  `content/stories/` and the samples); on Supabase, publishing makes them visible through the database.
- The preview shows the family's content in a plain view; it should embed the family reader once part B1 exports it.
- Email change confirmation link uses Supabase's own verify page (the site has no email-change page yet).
- Owner must supply: business details and support address (edge-function settings), a Resend account with a verified
  domain, a sending address and a read reply-to inbox, a native reader per language for `REVIEW-NOTES.md`, a lawyer's
  answer on the `פרסומת` marking and on reminders with a link to the passes page.

## Stage 4, part B1 (Builder): the family side after sign-in

Status: DONE for B1 (22 Nov 2026), not committed. Checks on the final code: `npm run typecheck` 0 errors (whole
project); `npm test` 258 pass (21 files; mine: `tests/zone.test.ts`, `listen.test.ts`, `content.test.ts`, updated
`local-data.test.ts`); build passes; full Playwright suite 57 pass, 3 skipped (my `e2e/stage4b1.spec.ts`: 8 tests,
phone 390 + desktop 1440, English + Arabic; part A's `account.spec.ts` updated for the new library). Run against a
private copy of the build because other helpers rebuild `build/` while tests run. 50 screenshots in
`qa/out/stage4b1/` looked at; faults fixed. No fresh-context reviewer yet (none could be started from this helper).

- [x] Content: types `src/content/schema.ts`; loader `src/data/local/content.ts` (only LocalServer calls it, content
      only after `hasAccessToStory`); samples `content/stories/sample-a|b|c` (one per group, 5-6 pages, four
      languages, marked "Sample"); their media made by `node src/content/make-samples.mjs` (painted SVG pages,
      tick "test recordings" with word timings, 18-21 s code-drawn films + VTT in 4 languages, step pictures and loops)
- [x] Progress API: `listProgress` / `saveProgress` in `DataApi` (local + Supabase `progress` table)
- [x] Library `routes/app/library.tsx`: profile picker (more than one profile), age group, access panel, continue,
      shelf (`features/family/Shelf.tsx` on `src/library/engine.ts`, transforms written outside React) or list
      (default with reduced motion or no 3D; choice remembered)
- [x] Storybook page `routes/app/story.tsx`: Read, Listen, Watch, Do doors, always visible; unavailable doors say why
- [x] Reader `features/reader/` + `routes/app/read.tsx`: curl engine (fresh canvas per mount) with DOM text at rest;
      flat book for reduced motion / no WebGL / `?book=flat`; zone layout `src/reader/zone.ts`; text size; Listen +
      word marking + auto-flip switch (`src/reader/listen.ts`); hand turn pauses; progress; access-ended screen
- [x] Film `features/film/` (Media Chrome 4.19.4, lazy): poster, metadata preload, captions on + remembered, position
      remembered, controls under the picture (never hidden), RTL, four-language labels, iPhone video full screen fallback
- [x] Activity `features/family/ActivityView.tsx` + `routes/app/do.tsx`; "We did it!" saved
- [x] Collections `routes/app/collections.tsx` (`/collections/stories|films|activities`): film plays and activity opens
      in place; link to storybook; age filter; locked items say what opens them
- [x] Settings: "Reading and films" (auto-flip, captions)

### How it fits together
- Media conventions the loader looks for (not yet in `content/SCHEMA.md`; please add): `pages/NN.*` (or
  `pages[].image`), `cover.*`, `audio/<lang>/NN.mp3|m4a` + `NN.json` (`{duration, words:[[start,end]...]}`, one per
  white-space word of `text`), `film/<lang>.mp4` else `film/film.mp4`, `film/poster.*`, `film/<lang>.vtt`,
  `activity/step-N.*` (+ `.mp4` loop when `loop:true`), `activity/material-<id>.*`. Optional `teaser` in `<lang>.json`.
- Catalogue: real stories first, then samples, then part A's text-only seeds; each group's first 3 are its trial.
- Prefs (auto-flip, captions, text size, shelf/list, hint) are per account in localStorage (`storytime.prefs.<id>`);
  the active profile in `storytime.activeLearner.<id>`; film position in `storytime.film.<learner>.<story>`.
- Test hook: `window.__storytimeListenRate` speeds recordings in browser tests.

### Not done or not proven
- Supabase backend returns no zones, pictures, audio, film or activity yet (signed media links not built); the
  local backend serves media from the build (hashed addresses, test mode only).
- Prefs and film position do not follow the account to another device (needs a `profiles.prefs` column).
- Favourites ("my shelf"), first-story trial counter "1 of 3 opened", print view: not built.
- Real voice: none. Listen uses tick recordings; dev server only: browser speech stand-in for pages without one.
  On phones the browser asks for a tap on Listen after opening from the door (tested; the reader says so).
- Safari/WebKit not run (not installed); iPhone full screen and audio unlock unproven on a real iPhone.
- Film seek bar is not mirrored in Arabic/Hebrew (time runs left to right); decide in the design pass.
- Real story b02 pages are ~25 words: at the larger text size they scroll on a 320 px phone (normal size fits).

### For the design pass and the Studio
- Neutral look only: paper `#fbf8f1`, door pictures and icons in `features/family/icons.tsx`, film CSS
  `features/film/film.css`, reader colours in `features/reader/paint.ts`. Shelf covers use the first page picture
  until a `cover.*` exists.
- The words sit on a soft paper wash over the picture's `zone`; side zones become full-width bands on phones, so
  keep the top or bottom band calm in every picture, and both sides calm for side zones (art never flips).
## 3D hero (Stage 3 helper): code-built characters and gestures

Status: BUILT AND CHECKED (22 Nov 2026), not committed by this helper. Checks on the final code: 10 tests pass
(`npx vitest run --config scripts/hero/vitest.config.ts`), `npx tsc --noEmit` clean, screenshots looked at.

What exists (all in `src/hero3d/`, nothing downloaded, nothing AI-made):
- `buildFigure(sheet)` (`figure.ts`): a character from any `Sheet`. `rig.ts` proportions and the 19 standard bones
  (T-pose, unrotated); `mesh.ts` rounded-form builder; `body.ts` body, clothes, hair and extras as ONE skinned mesh
  with vertex colours (no textures; 3,700 to 9,900 vertices); `head.ts` the head surface shared by skull, hair and
  face; `face.ts` eyes, lids, brows, mouth (morph targets); `materials.ts` flat toon shading, soft outline
  (inverted hull), contact shadow, key light. Every hair style, top, bottom, shoe and extra in the contract is built.
- Gestures (`pose.ts`, `solver.ts`, `gestures.ts`): each of the ten is written once as a pose over time in
  body-relative units (hands by two-bone IK relative to the shoulder, the chest midline or the head; feet planted
  by IK; squash and stretch from the ground up), so it plays unchanged on every sheet. `idle` breathes, shifts
  weight, blinks and glances at the pointer. A change of gesture is an inertial blend (old pose and speed die away).
- `<HeroStage sheets lang labels mode>` (`HeroStage.tsx`, `stage.ts`, `icons.tsx`): one character at a time,
  arrows and face chips to switch, ten picture buttons (pictograms are drawn from the gestures themselves), drag
  to turn, tap the stage to wave, arrow keys along the button rows. Reduced motion: the same canvas shows still
  poses. No WebGL (or a lost context): pictures from `src/hero3d/stills/`. The canvas draws only while on screen.
- Game export (`bake.ts`, `glb.ts`): `node scripts/hero/export-glb.mjs` (or the GLB buttons on the lab page)
  writes a figure with skeleton, face morphs and the 11 clips to GLB (about 1 MB each) and reads it back.
- `src/cast/samples.ts`: the six hero characters, picked from the first cast (`cast.ts`) so 2D and 3D share sheets.
- Lab page `/lab/hero` (`src/lab/hero.tsx`; `?cast=all` shows all thirteen sheets). Stand-alone copy that does
  not need the rest of the app to compile: `node scripts/hero/serve.mjs`.

How to re-check
- `node scripts/hero/shots.mjs frames` → `qa/out/hero/sheet-<id>.png` (every gesture, five moments each) and
  `qa/out/hero/frames/`; `... pages` → `qa/out/hero/pages/<width>-<n>-<gesture>.png` (live page, 390 and 1440);
  `... stills` → rewrites `src/hero3d/stills/*.webp`. RUN `stills` AGAIN whenever a sample sheet or a gesture changes.
- `qa/out/` is git-ignored: the screenshots are on this machine only.

Decisions to know about
- Colours a sheet does not name (hat, scarf, bag, trim, blush, brows) follow the flat puppet in
  `src/studio/figure/` (`palette()` in `body.ts`), so both pictures agree. `sheet.ts` was not changed by this helper.
- The 3D head is 9% larger than `build.heads` says (`rig.ts`), to keep faces readable at hero size.
- The hero tests live in `src/hero3d/__tests__` with their own config (`scripts/hero/vitest.config.ts`) because the
  main vitest config only looks in `tests/`. Adding `src/hero3d/**/*.test.ts` to its `include` puts them in `npm test`.
- Screen-reader labels in `HeroStage` are English placeholders: pass `labels` from the dictionaries when the
  landing page uses it. The stage disc and buttons use the neutral tokens; brand colours are Stage 2.

Known weak points (honest list)
- Hands are mittens with a thumb, no fingers. Faces are flat features on the head: fine from the front, flat in
  profile (seen for a moment in the spin); the head cover looks boxy in profile.
- Cloth and hair do not swing: skirts, coats and long hair are skinned, not simulated. In the jump the knees show
  under a skirt; long hair can cut into the shoulders when the head tilts far.
- The walking stick hangs upright from the hand instead of being leaned on.
- Adults are drawn at the sheet's realistic 6 heads, so their faces are small on a phone.
- Speed on a real phone is NOT measured (only a software renderer here), and Safari on iPhone is not tested
  (no WebKit build in this container). Draw calls per figure: 2 skinned + about 9 small face meshes + shadow.
- Pictograms for clap, think and peek read less clearly than wave, jump and spin.

Next steps
1. Test on a real iPhone and a mid-range Android (frame rate, touch, context loss).
2. Put `<HeroStage sheets={HERO_SAMPLES} lang={lang} labels={...}/>` on the landing page; add the labels to the dictionaries.
3. A fresh reviewer and the owner pick which characters and which 7 to 10 gestures stay.
4. If wanted: fingers for counting and pointing, a little follow-through on hair and skirts, a leaned-on cane.

## Instruction pictures (Studio helper): three directions for the activity pictures

Status: IN PROGRESS (started 22 Nov 2026). Not committed. All three directions draw both activities (first
drafts); polishing rounds and the final renders are still to do.
- Brief: a fixed instruction cast, three different visual directions, both example activities rendered in each
  ("Here You Are, Thank You", ages 2-3, and "The Talking Stick", ages 4-5), a comparison page for the owner.
- Note: the brief called the first activity "A04's"; in `outlines.md` today it belongs to A03 (A04 now has
  "The Looking Frame"). The named activity, as written under A03 today, is the one drawn.
- The cast: `src/cast/instruction-cast.ts` (teacher Mona, Mum, Dad, Grandpa, Lia 2½, Tom 4, Sara 6, Jonah 8).
- The three looks as data: `src/studio/style/instruction-profiles.ts` (`above`, `hands`, `stage`).
- The drawing: `src/studio/instructions/` (`above.ts`, `hands.ts`, `stage.ts` side by side; `kit.ts` shared things
  and signs; `actors.ts` posing with the builder; `activities.ts` cards and captions; `mount.ts` canvas + real
  caption text; `cast-sheet.ts`).
- Export: `node studio/scripts/instructions-export.mjs check|card|strip|stills|loops|contact|cast|all`
  (its own page in `studio/scripts/instructions/`). Working files go to `studio/out/instructions/` (ignored).
- Still to do if this is interrupted: polish each direction at phone size, lab page `src/lab/instructions.tsx`
  + one route line, final renders into `docs/previews/instructions/`, the comparison `README.md` there.
- The figure builder was being rewritten by another helper while this was made (side views, kneeling, palm
  hand arrived mid-way): if a render fails with a missing export in `src/studio/figure/`, wait and run again.

## Preview (25 Nov 2026): hidden test link on GitHub Pages

Live: https://moaadswaed48-ship-it.github.io/StoryTime/next/ (the old site at `/StoryTime/` is untouched).

- Publish again with one command: `node scripts/deploy/preview.mjs` (`--no-push` to lay it out and check first).
  It builds with `BASE_PATH=/StoryTime/next/`, `SITE_ORIGIN=https://moaadswaed48-ship-it.github.io`, `NOINDEX=1`
  and the local test-mode data layer (any `VITE_SUPABASE_*` is dropped), then replaces only `next/` on `gh-pages`
  in a separate worktree (`$PAGES_WORKTREE`, default `/tmp/storytime-gh-pages`), commits and pushes. It refuses
  to commit anything outside `next/`. It builds the working tree as it is, uncommitted files included.
- Hidden from search: `NOINDEX=1` makes the root layout put `<meta name="robots" content="noindex, nofollow">` on
  every page, the SPA fallback included (the script fails if one page lacks it); `next/robots.txt` disallows all
  (advisory: the root robots.txt belongs to the old site). The test-mode banner now shows on every page.
- Direct links into the app: GitHub Pages serves only the root `404.html` (old site), so the script writes the SPA
  fallback as `index.html` into every client-only folder (`/:lang/app/...`, `/:lang/auth/...`) for all four
  languages and every known story id (folders in `content/stories/` + the seed samples). A story id that did not
  exist at build time still 404s when opened directly; it works from inside the app. Republish after adding stories.
- Test mode caveat: the local backend bundles the sample and pilot story text in hashed JS chunks, so on the
  preview it is reachable by anyone who digs into the files (the pilot stories are StoryTime's, none is the author's).
  Never publish the preview with the author's story in `content/stories/`.
- Fixed while publishing: `/:lang/legal/*` threw "loader is not defined" in the browser (`clientLoader = loader`;
  the client build strips `loader`).

## Landing words (Stage 8 copy, helper, 25 Nov 2026)

Status: words and plain structure DONE; visual design not started (by design). Not committed by the helper.
- Words in four languages: `src/i18n/<lang>/landing.ts`, typed by `src/i18n/landing-schema.ts` (`satisfies`, so a
  missing key fails `tsc`). They load only with the landing route (`src/i18n/landing.ts`, route `loader` and
  `clientLoader`): the shared `Dict` is serialised into every page's HTML, so landing words there would put the story
  excerpt on every page.
- Page `src/routes/landing.tsx`: hero, what is inside a story (A04), values, evidence with the illustration graph
  (`src/features/landing/ImpactChart.tsx`, draw-in only when not reduced motion), how it works, age groups, plans
  teaser with the law's "Cancel a purchase" box, questions and answers. Footer unchanged.
- Copy decisions, sources, lines to update and lines for a native editor: `docs/landing/COPY-NOTES.md`.
- Checks: `tsc` clean for these files; `tests/landing.test.ts` (keys, scripts, excerpt equals A04 page 5, headline
  length, illustration label); `e2e/landing.spec.ts` 14 tests pass at 390 and 1440 (sections, graph name and
  description, reduced motion static, draw-in, excerpt only on the landing pages); `e2e/public.spec.ts` and the
  "no story text" test in `e2e/stage4b1.spec.ts` pass (it now allows exactly A04 page 5, with a comment). Run on a
  private copy of the build. Phone screenshots in `qa/out/landing/` looked at.
- Not done: no fresh-context review; the 3D hero, teaser shelf and parent/teacher chooser from the product
  checklist are not on the page; the graph should go public only with the owner's papers (checklist open decision 4).

## Legal pages (Stage 9 helper, 25 Nov 2026): drafts in four languages, wired into the site

Status: DRAFTED AND WIRED, not reviewed by a lawyer or a native reader, not committed.
Checks on the final code: `npm run typecheck` 0 errors; `tests/legal.test.ts` 8 pass (all pages and sections in four
languages, same shape and same placeholders and links per section, links resolve, Arabic/Hebrew script, fee cap
matches `maxCancellationFee`, terms version published); `e2e/legal.spec.ts` + `public.spec.ts` + `account.spec.ts`
41 pass at 390 and 1440 px (run on a private copy of the build). Screenshots looked at: `qa/out/legal/` (privacy and
refunds, Arabic and Hebrew, 390 px; faults fixed: version name broken inside Arabic text, placeholder boxes touching
the line above). Unrelated failure seen: `tests/content.test.ts` "refuses content without access" fails because new
stories in `content/stories/` (a12, c03, another helper) push `sample-b` out of the 4-5 trial.

- Pages `/:lang/legal/{terms,privacy,refunds,accessibility,credits,cookies}/`, public and pre-rendered (`LEGAL_DOCS` in
  `src/seo/paths.ts`). Words: `src/i18n/<lang>/legal.ts`, type `src/i18n/legal-schema.ts` (English is the master; a
  missing key fails the compiler), loaded only on these pages by `src/legal/load.ts`; renderer `src/legal/LegalText.tsx`
  (`[[...]]` = visible placeholder, `{path|label}` = site link; tables become cards on phones).
- Every page opens with the "draft, not reviewed by a lawyer" banner. Open questions and placeholders:
  `docs/legal/LAWYER-PACK.md`; `// LAWYER Qn` comments in `src/i18n/en/legal.ts`.
- Footer links all six pages; "Cancel a purchase" page links to the refunds page; checkout "Your right to cancel" now
  opens the refunds page in a new tab; sign-up links unchanged (terms, privacy).
- Terms version bumped to `draft-2026-11-25` (`src/data/terms.ts`, with `TERMS_HISTORY` recording that the old
  `draft-2026-11-22` had no text); new migration `20261125100000_terms_draft_2026_11_25.sql` keeps the old version.
- Found while checking: account deletion keeps the address in `email_log` (the privacy page says so; lawyer Q10).

## Stage 4, part C (Builder, 25 Nov 2026): gaps that do not depend on the look

Status: BUILT AND CHECKED (25 Nov 2026), not committed. Neutral tokens only. Final check numbers are at the end of
this section.

- [x] **Privacy: no address left in the email log after deletion.** Migration
      `20261125120000_email_log_privacy.sql`: `email_log.to_email` may be null, new `to_email_hash` (salted SHA-256,
      same salt and formula as `private.trial_ledger`, function `private.email_hash()`, no client may call it).
      `delete_my_account()` replaces the address in every earlier row of the account at once; trigger
      `email_log_forget_deleted` replaces the address of the account-deleted email as soon as it leaves
      queued/sending (sent, skipped, failed for good, bounced). Rows of accounts deleted earlier are hashed by the
      migration. Kept per row: template, language, status, times, message id, dedupe key. Local backend: the outbox
      does the same (`toHash`, `to: null`; the goodbye email counts as sent at once in test mode). Tests that failed
      before and pass after: `tests/db/email-log-privacy.test.ts` (6), `tests/stage4c-local.test.ts` (2).
      `queuedEmail()` skips a row with no address. Privacy page "How long we keep it" updated in four languages
      (draft banner kept); `docs/legal/LAWYER-PACK.md` section C updated. Still kept with the address: the
      do-not-send list (`email_suppressions`) for bounces and complaints, as the page says.
- [x] **All 45 stories in the app** (`content/stories/a01..c15`, each in its own age group; the samples and the
      text-only seeds stay after them, marked "Sample", never trial stories). The author's story is NOT wired
      (it is not in `content/stories/`, and the preview must never carry it).
      - Trial stories (`src/data/local/trial-picks.ts`, first on the shelf): 2-3 **A04** Slow, Slow, Together, **A01**
        One, Two, Three, Wheee! (counting), **A07** Boom, Says the Sky (a scared feeling); 4-5 **B02** The Shell That
        Sings, **B01** Ten Goats Home (counting to ten), **B09** The Kite That Kept Falling (keep trying); 6-8 **C01**
        Ten Pomegranates, Two Baskets, **C03** The Quiet Morning (helping Mother), **C10** Long-Legs Flies South
        (science). One values, one numbers, one feelings or science story per group. On Supabase the owner sets
        them in the owner's area.
      - Placeholders, clearly marked, gone the moment a file exists: `src/features/family/Placeholder.tsx` (hatching,
        a picture sign, a dashed tag "Placeholder: this picture is not drawn yet") on every page without a picture
        (DOM page and the curl's canvas, `drawPlaceholder` in `features/reader/paint.ts`), activity steps and
        materials; covers without a picture get a dashed frame and "No cover yet".
      - Films: no player without a file. Watch page and films collection say "Film coming soon" (the films
        collection lists planned films, `features.filmSoon`). Listen door: "Voice coming soon"; the reader's Listen
        button is disabled. Words changed in four languages (`doors.noRecording`, `doors.noFilm`, `film.notReady`).
      - Loader fix: a14's `story.json` lists 3 activity materials, every language file 2 (the two boxes are one
        line). The loader now shows the language file's lines and only refuses a story for a problem with the book
        itself. **Story Room: merge `big-box` and `little-box` in `a14/story.json`** (no text changed here).
      - Unit test opens every story in all four languages (`tests/stage4c-local.test.ts`); e2e reads A04, B02 and C01
        to the end in Arabic and English at 390 and 1440 px (`e2e/stage4c.spec.ts`). The "no story text in public
        HTML" test in `e2e/stage4b1.spec.ts` still passes with all 45 stories.
- [x] **Favourites ("My shelf")** per profile: heart button on the storybook page, "My shelf" row in the library
      with its empty state. Table `favourites` (RLS per account, cascades with the profile, in "Download my data").
- [x] **Print view for activities**: Print button on the activity page; print CSS in `src/app.css` prints only the
      activity (`data-print-root`), moving steps as stills, no buttons or navigation.
- [x] **Trial counter** "1 of 3 trial stories opened" in the access panel (`AccessSnapshot.trialOpened`: trial
      stories that any profile has read, watched or done).
- [x] **Settings and film position with the account**: `profiles.prefs` (only autoFlip, captions, textScale, view,
      hintSeen; a database check refuses anything else) and `progress.film_position_s` (migration
      `20261125130000_family_prefs_favourites.sql`). `usePrefs` copies the account's settings into the device cache
      once when the account loads and sends each change to the account. The film saves its place about every 10 s,
      on pause, and clears it at the end; another device starts there.
- [x] **Email change (test mode)**: Settings, Account, "Change email address": a link to the new address
      (`requestEmailChange`), the address changes only when the link is opened (new page `auth/confirm-email`), then a
      notice to the old address. Refuses a bad address, an address with an account, and a second request within a
      minute; the link works once for 24 hours. Supabase: `auth.updateUser({ email })` + `verifyOtp(type
      'email_change')`; the auth-email-hook now links to the site page. NOT run against Supabase.
- [x] Old tests fixed: `tests/content.test.ts` (sample-b is no longer a trial story: it now buys a test pass);
      `tests/zone.test.ts` b11 (one long hyphenated word on a 320 px phone at the larger size: the side padding gives
      way, words are never split, `src/reader/zone.ts`); database tests get longer timeouts in `vitest.config.ts`
      (each file builds a Postgres with every migration). `e2e/stage4b1.spec.ts` gives its family a 4-5 pass so the
      sample with test recordings stays open. The Supabase stand-in in `tests/db/supabase-data-layer.test.ts`
      learned `.in()`.

### Not done here: needs the owner's accounts or a decision
- Real voice, films and art (Studio work); the author's story (her written consent, and never on the preview).
- Supabase project (prefs, favourites, film position, email change and the trial counter are written for it and
  the SQL is proven in PGlite, but nothing ran against a real project), Resend (real emails, including the
  email-change emails), the payment company (receipts, payment history links, refunds).
- Supabase content import: real stories, trial flags and media links reach the Supabase backend only through the
  owner's area; `getStoryContent` there still returns no pictures, zones, film or activity.
- Classroom mode, "privacy promise for kindergartens", contact form and owner inbox, owner refund processing.

### Checks (25 Nov 2026, on the final code)
- `npm run typecheck`: 0 errors. `npm test`: 353 pass in 28 files (new: `tests/db/email-log-privacy.test.ts` 6,
  `tests/db/family-prefs.test.ts` 5, `tests/stage4c-local.test.ts` 14).
- `npm run e2e` (build included, so `npm run build` passed): 90 passed, 4 skipped (WebKit-only and once-only
  checks), 0 failed, in 18 minutes; new `e2e/stage4c.spec.ts` 6 tests at 390 and 1440 px. Screenshots in
  `qa/out/stage4c/` looked at (reader pages with placeholders in Arabic and English, library per group, storybook
  doors, activity and its print view, my shelf, email change).
- Preview republished (`node scripts/deploy/preview.mjs`: 1059 pages, 58 story ids, all noindex). Live check at
  390 px in Chromium on https://moaadswaed48-ship-it.github.io/StoryTime/next/: test-mode sign-up lands on B02; each
  group lists its 15 stories (4-5: 3 open); A04, B02 and C01 read to the end in Arabic (Arabic text checked) and in
  English, a marked placeholder on every page; C01's activity (5 steps, Print); the six legal pages in Arabic and
  English (200, titled; the new privacy sentence is live); robots noindex; no page errors.
- Not done: no fresh-context reviewer (none can be started from this helper); Safari/WebKit not run here.

## Site review (fresh reviewer, 25 Nov 2026)

Status: review written, small fixes made, not committed. Full report: `docs/reviews/site-review-25nov.md`
(findings ranked BROKEN / UNTRUE / CONFUSING / WEAK, screenshots in `qa/out/review/`).
- Fixed: activity material ids in A14, B12, B15, C05, C06, C08 now match the language lines (ids only, no words);
  new test that every story folder agrees with its `story.json` (C03's chopping board is the one known gap, for the
  Story Room); the reader shows "Voice coming soon" instead of a dead Listen button and auto-flip switch; the Danish
  accessibility title no longer scrolls the phone sideways; 44 px site-name link; compact age chips fit at 390 px;
  pass-card heading level.
- Open (owner or Story Room): home-page hero promises films, pictures and a voice in the present tense; two menus on
  signed-in pages; footer lacks Help, Contact, language picker and business details; library is word-heavy for small
  children; fast page flips are not saved; axe, Lighthouse and Safari not run (not installed).

## Site review fixes, second pass (helper, 25 Nov 2026)

Status: FIXED AND CHECKED, not committed. Neutral tokens only; the look is not decided. Details and evidence:
`docs/reviews/site-review-25nov.md`, section "Fixes (25 Nov, second pass)".
- [x] **Honest landing words (rule 4), four languages.** The hero now says each story *will have* a book, a film and
      an activity, and a new line beside it (`hero.note`, `data-testid="hero-note"`) says what is ready today (the
      words and the activity of every story) and what is still being made (pictures, films, the narrator's voice).
      A04's Read, Listen and Watch cards, "Try 3 stories" step, the FAQ answers on screen time, languages and the
      trial, the landing meta description, the storybook hint ("All four are always here") and the onboarding
      language line no longer speak of films, pictures or a voice as if they existed. The plans, sign-in and sign-up
      meta descriptions said "placeholder page, not active yet", which is no longer true: rewritten. Emails and the
      plans page had no such claim. Lines to revert when production lands: `docs/landing/COPY-NOTES.md` section 3.
- [x] **One menu on signed-in pages.** The header's menu is the only one: Library, Collections, Settings, Plans (and
      the owner's area for the owner), the current page marked; the app's second bar is gone (`routes/app/layout.tsx`,
      `ui/SiteHeader.tsx`, `ui/Shell.tsx` lost its `nav` prop). The owner's area keeps its own sub-menu inside it.
- [x] **Footer on every page:** Cancel a purchase, Help, Contact, Plans, the six legal pages, a language picker
      (`LanguageLinks`, shared with the header) and the business-details placeholder.
      - Help `/:lang/help/` (`routes/help.tsx`, public, pre-rendered): the landing FAQ (only `faq.items` is loaded
        from the landing words, never the A04 excerpt; shared component `features/landing/Faq.tsx`), the contact
        form link, the support email as a visible placeholder, and the cancellation page.
      - Contact `/:lang/contact/` (`routes/contact.tsx`, public, pre-rendered): name (optional), email, message (up
        to 2,000 characters). Recorded through the data layer: `DataApi.sendContactMessage`; local test mode keeps it
        in this browser (`contactMessages`) and says so; Supabase: new migration
        `20261125140000_contact_messages.sql` (table `contact_messages`, owner-only read, `send_contact_message()`
        for anon and signed-in, 3 an hour per address; on the reviewed function list in `tests/db/catalogue.test.ts`).
        NOT run against a real Supabase project. No email is sent; the owner's inbox to read the messages is not built.
      - Words: `src/i18n/<lang>/support.ts` (`SupportDict`), footer and page titles in `common.ts` and `pages.ts`.
- [x] **Reader saves the last page on fast flips.** `features/reader/Reader.tsx` still saves a page after half a
      second at rest, and now also saves the latest page when the reader closes, the tab is hidden or the page is
      left; `useProgress` makes a progress read wait for saves on their way, so the storybook page shows the new
      page at once. Test: `e2e/stage4c.spec.ts` "fast page flips" (fails without the fix, passes with it).
- [x] **C03 chopping board.** The activity needs it (the adult slices the cucumber on a board, step 3 and the safety
      note), so it is a new material line in four languages, the adult doing the cutting: "A chopping board and a
      sharp knife, for the grown-up only" (Arabic and Hebrew through `docs/story-room/pilots/src/c03.*.json` and
      `storytool.py build`). `story.json` material ids now follow the language lines one to one (the plate, cup and
      napkin share one line, as A14 and others). `storytool.py check c03`: no errors. The known C03 exception is
      gone from `tests/content.test.ts`.
- [ ] **Left for the design stage: the library is mostly words for small children** (review item 7). What it needs:
      the shelf (covers) as the first thing on a phone, above the trial box, "Continue", "My shelf" and the age and
      view choices (fold those into one small grown-up row or behind the parent gate); the cover itself as the way
      in (no "Open this book" word button needed); a picture-only way back from the storybook page and the reader
      (a large home or shelf icon, 56 px or more); door pictures that read without words; and a check with the
      "two-year-old's hands" script (`qa/out/review/walk/child.spec.ts`) that every step works by pictures alone.
- Checks: `npm run typecheck` 0 errors; `npm test` 358 passed; `npm run e2e` 104 passed, 4 skipped, 0 failed;
  republished (1067 pages, noindex); live at 390 px in Arabic and English 4 of 4 passed
  (`qa/out/review/second-pass/`). No fresh reviewer and no native reader has looked at these changes yet.
- Still open from the review: trial box wording (item 8), short legal contents links (15), Latin names in legal
  pages (16), the 3D hero (17), axe, Lighthouse and Safari (not installed).

## Code-built 3D test shot (26 Nov 2026)
- 11-second A04 shot (Sami and Grandpa on a spring hill) built entirely in code with Blender Cycles on the CPU: `docs/previews/studio3d/a04-hill-test.mp4`, side by side with the owner's reference in `comparison-sheet.jpg`, verdict in `README.md`.
- Helper's verdict: about 4 out of 10 against the reference's 9. Light, lens and shallow focus come close; characters, cloth, fur and acting fall well short.
- Speed: 47 s per frame. A 2.5-minute film takes about 2 days of rendering; 3 hours of films about 4.6 months on this machine. A graphics-card machine is the precondition for a film library (owner's money decision).
- Waiting for the owner: judge the demo; if not good, rerun on Fable 5.2 high as he said.

## Film test with animals (started 26 Nov 2026, in progress)
- Owner's verdict on the code-built 3D shot: camera, depth effect and environment are good; the human characters are not. He asked for a new 30-second test film with animals that exercises most film-making features.
- The film: a 30-second cut of story A13 "Where Is Little Hedgehog?", seven shots. Brief: `docs/film/bakeoff/BRIEF.md`; measured costs and Blender 5.2 facts: `docs/film/bakeoff/TECH-NOTES.md`; shot table: `docs/film/bakeoff/shots.json`.
- Shared tools: `studio/scripts/bakeoff/` (every Blender call goes through `blender.sh`; `gate.sh` is the speed check) and `src/studio3d/bakeoff/common/harness.py`. Blender 5.2.5 now lives at `/home/user/tools/` (copied from the scratch folder).
- Results are recorded here only when the whole test is finished.

## Owner's area, part 2 (26 Nov 2026)

Status: BUILT AND CHECKED on the local test-mode backend and in PGlite; not committed; NOT run against a real Supabase
project. Neutral tokens only (no design). Product checklist item 20: "read contact messages", "process a cancellation
and refund" (without the payment company) and "edit pass prices".
- [x] **Messages** `/:lang/app/owner/messages/`: contact-form messages newest first, "Still to handle: n", a "Still to
      handle / All messages" switch, mark handled and back, and "Write back by email" (a `mailto:` link: the owner's own
      email app; the site sends nothing).
- [x] **Cancellations and refunds** `/:lang/app/owner/refunds/`: a warning box that no money moves from here (no payment
      company); each refund request with the buyer's email (or "Account deleted"), group, length, paid date and amount;
      a fee field with the legal cap shown (lower of 5% or 100 shekels); the amount to return; a required note ("how and
      when the money was returned"); "Mark as refunded" (final). Below, the requests from the public "Cancel a purchase"
      form (signed-out people), with handled and back.
- [x] **Prices** `/:lang/app/owner/prices/`: the nine passes, each starting empty with "Price not set yet" and its
      Placeholder tag; set (1 to 10,000 shekels, typed as "49.90", "49,90" or Arabic-Indic digits) or remove a price.
      The public plans page, the in-app plans page and the landing teaser now read the live prices once the page runs
      (the pre-rendered HTML still shows the static nulls); the "Before you buy" line "Prices are not set yet" becomes
      "The price shown at the moment of purchase applies" as soon as one price is set (new key `factValiditySet`).

### How it fits together
- Data: `OwnerApi` gained `listMessages`, `setMessageHandled`, `listRefunds`, `setRefundFee`, `markRefunded`,
  `setCancellationHandled`, `listPrices`, `setPrice` (`src/features/owner/data/api.ts`); types in `types.ts`; pure rules
  in the new `money.ts` (`parseShekels`, price limits, note length). Local: `LocalOwnerServer` writes the accounts store
  (`storytime.local.v1`: `contactMessages[].handledAt`, `cancellationRequests[].handledAt`, `refunds[].issuedAt/note`,
  new `prices`) and an audit row per change in the owner's log; `LocalServer.listPrices()` and `createOrder` now use the
  owner's prices.
- Supabase: new migration `20261126100000_owner_inbox_refunds_prices.sql`: `owner_inbox()`, `owner_set_message_handled()`,
  `owner_refunds()`, `owner_set_refund_fee()`, `owner_mark_refunded()`, `owner_set_cancellation_handled()`,
  `owner_set_price()`, each owner-only, SECURITY DEFINER, granted to `authenticated` only and listed in
  `tests/db/catalogue.test.ts`. New column `refunds.note`; new check `pass_prices_price_range` (100 to 1,000,000 agorot
  or null). `create_order` is unchanged: it still refuses every real provider while a price is null (`price_not_set`),
  now proven with a price set and removed by the owner.
- Screens: `src/routes/app/owner/messages.tsx`, `refunds.tsx`, `prices.tsx`; three new tabs in `layout.tsx`; three routes in
  `src/routes.ts`; small shared pieces (`MailLink`, `StateBadge`, `Email`) in `src/features/owner/ui.tsx`. Words in
  `src/i18n/<lang>/owner.ts` (sections `messages`, `refunds`, `prices`, new error and change-history words).

### Decisions taken (say if you disagree)
- **One way in for every owner change.** The direct column grants of part A (owner updating `pass_prices`, `refunds`,
  `contact_messages`, `cancellation_requests` under RLS) are revoked; the functions are the only path, so each change
  is checked and logged. `tests/db/review-fixes.test.ts` W8 now sets the fee through `owner_set_refund_fee()`.
- Audit: prices, refunds and passes are logged by the existing triggers; message and form-request marks write their own
  row holding only the id and `{handled}` (never the words or the address).
- Marking refunded needs the fee decided (0 is allowed) and a note of up to 500 characters, sets the refund `issued`,
  the pass and the order `refunded`, and is final. The family can read the note (their own refund row and "Download my
  data"); the screen says so. On Supabase, `issued` makes the existing email job send the refund email (not run).
- A price is 1 to 10,000 shekels or not set; no default or example number anywhere. Removing a price is allowed.
- The public form's requests are shown on the refunds screen (otherwise the owner could not see them at all).
- Test mode shows only what happened in this browser: the owner's note in the area now says so for everything.

### Not built, not proven
- NOT RUN against a real Supabase project: the seven functions over PostgREST, the error mapping in
  `src/features/owner/data/supabase.ts`. The SQL is proven in PGlite.
- No payment company: no real refund, no credit document (`refunds.credit_document_url` is unused), no "declined".
- The owner cannot cancel a pass on behalf of someone who used the public form; it is settled by email and marked.
- No count of new messages on the tab or the dashboard; no reply from inside the site (the reply email template exists).
- The pre-rendered public plans HTML still says "Price not set yet" until the script runs: when real prices exist,
  also update `src/data/prices.ts` and rebuild (the R8 test compares it with the database's launch values).
- Hebrew and Danish screens not looked at in a browser (typecheck proves the keys); no native reader yet. No fresh
  reviewer has looked.

### Checks (26 Nov 2026)
- `npm run typecheck`: 0 errors. `npx vitest run`: 392 passed in 33 files (new: `tests/owner-part2.test.ts` 10,
  `tests/db/owner-part2.test.ts` 11; changed: `tests/db/catalogue.test.ts`, `tests/db/review-fixes.test.ts`).
- Private build (`BUILD_DIR=<scratch>/owner/build`, its folder needs a `node_modules` link) served on its own port:
  `e2e/owner-part2.spec.ts` 6 passed (en + ar at 390 and 1440 px, plus a parent refused); `e2e/owner.spec.ts` 8 passed.
  Screenshots in `qa/out/owner-part2/` looked at (messages, refunds open and done, prices, public plans with a price,
  change history; Arabic and English, phone and desktop).

## Teachers: classroom mode (26 Nov 2026)

Status: BUILT AND CHECKED (26 Nov 2026), not committed. Neutral tokens only; the look is not decided.
- [x] **Classroom mode switch** for teacher accounts only ("Classroom mode", one hint line, four languages): on the
      storybook page, in the library and in Settings, Reading and films. Remembered with the account: new pref key
      `classroom` (migration `20261126110000_classroom_mode.sql` re-creates `profiles_prefs_check` with the extra
      boolean key; `cleanPrefs`, `PREF_KEYS`, `usePrefs` default off). Switching on from the library or storybook
      also asks for full screen in the same tap (not from Settings); switching off leaves full screen.
- [x] **Classroom frame** (`src/features/classroom/Classroom.tsx`, used by `routes/app/layout.tsx`) on the library,
      every story page (storybook, book, film, activity) and the collections: no menu, no footer, no trial or pass
      panel (the library hides `AccessPanel`), no email; only the site name (back to the library), a Full screen
      button where the browser allows it (hidden on an iPhone, which cannot) and "Leave classroom mode". Settings,
      plans and checkout keep the normal frame. Leaving needs no parent gate: it only brings back the menu, whose
      settings and passes stay behind the gate. None of the classroom pages ever shows the parent gate.
- [x] **Book** (`features/reader/Reader.tsx`, `src/reader/zone.ts`): much larger words (floor x1.5, natural size
      x1.6, ceiling x1.7 of the normal ones; it grows the paper wash over the picture before it shrinks the words, and
      falls back toward the normal size only when a long page on a phone would otherwise scroll; one word wider than
      the box steps the size down). On a tablet or larger: 80-96 px page-turn buttons at the two edges of the book, in
      the story's reading direction (forward on the left in Arabic and Hebrew); on a phone the usual large buttons at
      the foot. Larger top-bar controls and a full-screen button. Works the same in the curl book, with reduced
      motion and in the flat book used without WebGL.
- [x] **Film** (`routes/app/watch.tsx`, `features/film/film.css`): as wide as fits with its controls on one screen,
      64 px controls, captions about 1.9 times larger, large back button.
- [x] **Activity** (`features/classroom/ClassroomActivity.tsx`): one card at a time. "Get ready" (title, what it
      teaches, what the group needs), then one card per step with its picture as large as fits and its caption in
      very large type; "Step 2 of 5"; large buttons at the edges (at the foot on a phone) and the arrow keys; "We did
      it!" on the last card. Under it, "For the teacher": the class note first, the safety note, the whole idea.
      Print shows every card one after another and the notes, no buttons.
- [x] **The "In a class" note**: every story already carries it (`activity.inClass` in all 45 stories x 4
      languages, checked; `content/SCHEMA.md`). It was already shown to everyone; for a teacher account it now comes
      right after the goal, and it is empty-safe (a story without one shows nothing). Nothing written for the Story
      Room; no story text touched.
- Decisions: any role may store the `classroom` key (the screens use it only for teachers, so a role change never
  breaks a row). A teacher with several classes still meets the class picker once per device (class names only;
  needed so progress is saved to the right class). The library keeps "Reading: <class>", continue, my shelf and the
  age choice in classroom mode. The test-mode banner stays visible in classroom mode (honest in test mode only).
- Checks: `tsc` 0 errors; vitest 111 passed in 8 files (new `tests/classroom.test.ts` 10, incl. every page of every
  story in its longest language on phone, tablet, laptop and projector pages; new `tests/db/classroom-pref.test.ts`
  3 in PGlite). `e2e/classroom.spec.ts` on a private build copy: 8 passed, 2 skipped by design (the 1920 px runs
  happen in the desktop project only): en + ar at 390 and 1440 px, 1920 px big screen (curl and flat book), reduced
  motion, a parent sees no switch. Existing `e2e/stage4b1.spec.ts`, `stage4c.spec.ts`, `account.spec.ts`: 23
  passed, 1 skipped. Screenshots in `qa/out/classroom/` looked at; fixed from them: step words below the fold at
  1440 x 900, film controls below the fold, a repeated "Get ready" label, the stage 6 px too tall at 1920.
- Not proven: real full screen on an iPad or a projector, Safari/WebKit (not installed), a real Supabase project
  (the SQL is proven in PGlite only), a real classroom (distance reading, glare). No fresh reviewer and no native
  Arabic, Hebrew or Danish reader has looked at the new words ("وضع الصف", "מצב כיתה", "Storskærmstilstand").
- Not built (teacher items on the checklists): the short "privacy promise for kindergartens" page (SHOULD; legal
  wording, needs the lawyer pack and the owner), the "receipt in the name of" field for a kindergarten (needs the
  payment company), and the LATER items (class licence, assigning stories, class reports, moving between home and
  class accounts).

## Launch readiness (26 Nov 2026)

Status: DONE for the parts that need neither the look nor an outside account; not committed by the helper. Full
report, numbers and open items: `docs/reviews/launch-readiness-26nov.md`.
- [x] **Accessibility:** `e2e/a11y.spec.ts` (new, in the suite): axe-core 4.14.0 (WCAG 2.2 A/AA + best practice) and
      a 44 px touch-target check on every public page type, the not-found pages and 19 signed-in screens, English and
      Arabic, 390 and 1440 px (140 audits, 0 violations); keyboard walks (skip link, visible focus on every stop,
      sign-up to reader by keyboard). Fixed: test-mode notice moved inside the header (landmarks, every page); film
      player captions toggle and time display; text-field borders 3:1; legal contents links full-row; Latin names in
      Arabic and Hebrew legal text isolated (no words changed).
- [x] **Speed:** `scripts/qa/lighthouse.mjs` (lighthouse 13.6.0, mobile, median of 3). Public pages no longer load the
      data backend for a visitor with no session (`mayHaveSession`, `whenApiLoaded` in `src/data/index.ts`): 12 of
      14 page types went from about 1.17 MB to about 0.52 MB. "Cancel a purchase" no longer shifts; no favicon 404.
      After: performance 99-100, accessibility, best practices, SEO 100 on all 56 public pages.
- [x] **Search and sharing:** `sitemap.xml` and `robots.txt` at build time (`src/seo/sitemap.ts`; preview disallows
      all, launch allows public pages and names the sitemap); canonical and hreflang verified on all 57 pre-rendered
      pages (`e2e/launch.spec.ts`); Open Graph words (no picture); `WebSite` structured data on home pages only; a
      real not-found page in four languages (`src/ui/NotFound.tsx`).
- [x] **Review items 8, 15, 16 done** (trial box "3 days left" with each language's plurals).
- [x] **Safety read:** no secrets, no story text beyond A04 page 5, none of the author's story in any built file.
- New for everyone: `BUILD_DIR=/some/dir npm run build` and `BUILD_DIR=... node scripts/serve.mjs` build and serve a
  private copy (outside the project the folder above needs a `node_modules` link). New dev dependencies, vetted in
  `docs/SKILLS.md`: `axe-core`, `@axe-core/playwright`, `lighthouse`.
- For other helpers: **owner's area (prices)** — `usePrices` on the public home and plans pages loads the whole
  backend for every visitor (1.2 MB in test mode); keep the static list there or fetch prices without the backend.
  **Classroom** — `Classroom.tsx` renders its own test-mode notice outside any landmark (axe "region"); the header now
  carries it. **Launch checklist** — keep `ALLOW_TEST_PAYMENTS` off on the payment function; set `SITE_ORIGIN`.
- Open (design stage or owner): icons, web app manifest and share picture; domain; Search Console; Safari/VoiceOver
  (WebKit not installed here); native readers for the new words; Hebrew and Danish signed-in screens not axe-audited.

## Integration of the 26 Nov site work (integrator, 26 Nov 2026)

Status: the owner's area part 2, classroom mode and launch readiness now run together and pass the whole suite on one
private build. Not committed. Neutral tokens only; no design decisions; no story or legal words changed.

### What was fixed, and why
- **Database list of callable functions (`tests/db/catalogue.test.ts`).** It already passed on the combined tree (the
  owner helper had listed the seven new functions; the classroom migration adds no function). Each of the seven was
  read: owner check first, SECURITY DEFINER, empty search path, revoked from signed-out visitors, granted to signed-in
  users only, and refused for a parent in `tests/db/owner-part2.test.ts`. Added one check so this cannot slip later:
  every `owner_*` function a signed-in user may call must raise `not_owner` itself (and, if SECURITY DEFINER, have an
  empty search path). All 22 do.
- **Prices on the public home and plans pages no longer download the data backend.** New
  `src/data/public-prices.ts` with `usePublicPrices()` (`src/features/commerce/usePrices.ts`), used by
  `routes/landing.tsx` and `routes/plans.tsx`. Test mode: reads the owner's prices from this browser's test store
  (key `LOCAL_DB_KEY`, now exported from `src/data/index.ts`; a test proves it equals the local backend's `DB_KEY`).
  Supabase: one plain request to `pass_prices` with only the publishable key (signed-out visitors may read that
  table); no Supabase client is loaded. Always nine passes; anything missing or not a positive whole number stays
  "Price not set yet"; a failed request keeps the static list. The signed-in plans and checkout pages keep `usePrices`.
  Tests: `tests/public-prices.test.ts` (6) and `tests/db/public-prices.test.ts` (2, against the real grants in PGlite:
  a visitor sees a price the owner sets and "not set" again when she removes it).
  Page weight (Lighthouse, mobile, launch build, one run per page, uncompressed):

  | Page | Before | After |
  |---|---|---|
  | Home en / ar / he / da | 1,213 / 1,229 / 1,225 / 1,215 KB | 555 / 572 / 567 / 557 KB |
  | Plans en / ar / he / da | 1,179 / 1,190 / 1,187 / 1,180 KB | 521 / 532 / 529 / 522 KB |
  | Sign-in (unchanged, for comparison) | 515 to 524 KB | 515 to 524 KB |

  Scores after: performance 98-100, accessibility, best practices and SEO 100 on all twelve.
- **Classroom test-mode notice.** The classroom frame has no site header, so removing its notice would have hidden
  test mode on classroom screens. It now sits inside the classroom bar's region (`Classroom.tsx`), like the header's.
- **Accessibility spec extended** (`e2e/a11y.spec.ts`): classroom storybook, library, book, film, activity (ready and
  a step) and the owner's messages, refunds and prices, English and Arabic, 390 and 1440 px: 0 violations, no touch
  target under 44 px.
- **Two specs read the shared `build/client`** even when the suite serves a private build (`e2e/landing.spec.ts`,
  `e2e/stage4b1.spec.ts` "no story text" checks): they now follow `BUILD_DIR`, so they check the build being served.
- **Found by eye, all four languages:**
  - Refunds, fee limit hint in Hebrew and Arabic read "לכל היותר ₪2.49 : …" (amount and colon scrambled): the amount
    was forced left-to-right while the Hebrew and Arabic amounts begin with a right-to-left mark. Now a first-strong
    isolate, as the `<bdi>` used for the other amounts on that screen (`routes/app/owner/refunds.tsx`).
  - Classroom film on a phone (390 px), every language: four 64 px buttons and the time did not fit; the full-screen
    button was cut off at the edge. Below 30rem the time now takes its own row under the buttons (`film.css`).
    `e2e/classroom.spec.ts` now fails if any film control sticks out of the frame.

### Other seams checked (no change needed)
- `src/routes.ts`, the four `common.ts`, `commerce.ts`, `stories.ts`, `owner.ts`: no clashes; the compiler checks every
  key in all four languages.
- Sign-in and reload: public pages settle as signed out without the backend only when the browser holds no session
  store; a direct link or a reload of the owner's area, a classroom page or the plans page loads the backend and
  comes back signed in (seen in the screenshot run: owner screens opened by direct link, classroom frame back after a
  reload, plans page showing the owner's price after a reload).

### Checks (final code)
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: 411 passed in 36 files, 0 skipped.
- Whole Playwright suite on a private build (`BUILD_DIR=<scratch>/integrate/build`, served on its own port):
  `BUILD_DIR=... E2E_PORT=4472 nice -n 19 npx playwright test`: **151 passed, 15 skipped, 0 failed** (23 min; the
  same before the two visual fixes). Every skip is a check that runs once, in the other screen size, and passed there.
- Screenshots and axe in all four languages at 390 and 1440 px: `qa/out/integrate/` (owner messages, refunds,
  prices, prices with one test price, public plans with that price, classroom book, film, activity, not-found, trial
  box; `axe-<lang>-<width>.json`): 0 axe violations, no sideways scroll, in Hebrew and Danish too.

### Still open
- Nothing ran against a real Supabase project: the plain price request follows Supabase's documented `apikey`
  header and is proven against a stand-in only.
- The home page's plan teaser hides "Price not set yet" on all three lengths as soon as any one price is set
  (owner's-area behaviour, unchanged). Suggestion: decide per length.
- Safari/WebKit, screen readers and native Hebrew, Arabic and Danish readers: still not done. No fresh reviewer.

## Fixes from the 26 Nov review (Builder, 27 Nov 2026)

Status: all ten findings of `docs/reviews/site-review-26nov.md` handled (1 to 9 fixed with tests, 10 listed for
native readers). Not committed by the Builder (the main session made a work-in-progress commit `a1138cb` midway).
Neutral tokens only; no story text, no legal meaning changed; no new packages; no real Supabase project touched.
Per-finding table: the "Fixes" section at the end of the review file.

### What changed, in plain words
- **Refunds tell the truth about money (1, 4).** The stored refund amount is now what goes back to the family (price
  paid minus the fee kept). The refund email shows Total paid, Cancellation fee and Refund. The family's Settings,
  Payment history, show each refund: refunded on, amount returned, fee kept (or "no fee"), and the owner's note, so
  the owner's hint "The family can see this note" is now true. "Download my data" carries the same amounts.
- **A launch build publishes no story text (2, hard rule 6).** A build with Supabase configured now leaves the test
  backend and every file of `content/stories/` out entirely (build-time switch `__TEST_BACKEND__` in
  `vite.config.ts`; any import of them becomes an empty module). The owner's Supabase code no longer reaches into
  the test-mode file (`summarise` moved to `src/features/owner/data/rules.ts`). Test mode and the GitHub Pages
  preview work as before (they still carry the sample and pilot stories, by design). `docs/reviews/
  launch-readiness-26nov.md` section 5 is corrected.
- **The owner can act on the public "Cancel a purchase" form (3).** Each request shows the paid orders that match
  its order number (8 or more characters of it, as in Settings, or the whole number from the purchase email; case,
  hyphens and words around it ignored) **and** the buyer's email. "End this pass and open a refund request" (asks to
  confirm) runs the very same cancellation as a family's own: within 14 days of payment, an active pass, queued
  passes moved earlier, a refund request with the legal fee cap, the cancellation email, every change in the change
  history; the request becomes handled. No match: the screen says so and suggests writing back. Refund cards now show
  the order number too.
- **Classroom (5, 6).** The film is never narrower than 448 px (28rem) on a short screen; the page scrolls a little
  instead. With no trial or pass, the classroom library shows one short note "for the grown-up" and the trial button
  (when the trial was never used) instead of a wall of locked books; after an ended trial or pass it says so. No
  class screen shows a "See passes" button any more (storybook, book, film, activity, collections).
- **Checkout charges only the price the family saw (7).** The price on screen is sent with the order; if the owner
  changed it meanwhile the order is refused (`price_changed`), nothing is made, and the page shows "The price has
  changed" with the new total.
- **Search engines (8). Decision: default to disallow, and refuse a launch build loudly.** Without a real
  `SITE_ORIGIN` (unset or the github.io placeholder) a build counts as `NOINDEX=1`: robots.txt disallows all and every
  page says noindex. A launch build (Supabase configured) with the placeholder and without `NOINDEX=1` stops with
  "Launch build refused: set SITE_ORIGIN …". The preview command is unchanged (it sets `NOINDEX=1`). For Lighthouse
  SEO runs, set a real-looking `SITE_ORIGIN` (comment in `scripts/qa/lighthouse.mjs`).
- **Price honesty per pass, and no real sale with placeholder seller details (9).** The home teaser decides per
  length ("Price not set yet", "Price not set yet for every age group", or nothing once all three groups are priced);
  "Before you buy" has a third line when only some passes are priced. `create_order` refuses any real payment company
  (`seller_not_set`) until both `private.settings.seller_name` and `seller_number` are filled. **Launch list:** set
  them (`update private.settings set seller_name = …, seller_number = …`) and replace the visible seller placeholders
  in the dictionaries at the same time.
- **Words (10).** Not changed; listed with the new words of this fix in `docs/emails/REVIEW-NOTES.md` (new last
  section).

### Where
- Database: new migration `supabase/migrations/20261126120000_review_26nov_fixes.sql` (earlier ones untouched):
  trigger `refunds_amount_returned`; `private.cancel_pass()` shared by `cancel_purchase()` and the new
  `owner_cancel_for_request(p_request, p_order)`; `private.order_ref_matches()`, `private.request_matches()`;
  `owner_refunds()` with `matches`; `create_order(…, p_expected_agorot)` (the 4-argument one is dropped);
  `private.settings.seller_name/seller_number`. `tests/db/catalogue.test.ts` lists the new signatures.
- Test backend: `src/data/local/server.ts` (`cancelPass()` shared, `listOrders()` with refunds, price check),
  `src/features/owner/data/local.ts` (`matches`, `cancelForRequest`, amounts). Shared rules: `src/data/rules.ts`
  (`refundReturned`, `orderRefMatches`), `src/data/prices.ts` (`lengthPriced`, `allPriced`).
- Screens: `routes/app/owner/refunds.tsx`, `routes/app/settings.tsx`, `routes/app/checkout.tsx`,
  `routes/app/library.tsx`, `watch.tsx`, `story.tsx`, `read.tsx`, `do.tsx`, `collections.tsx`, `routes/landing.tsx`,
  `features/commerce/PlanCards.tsx`; emails `src/emails/{types,schedule,render,samples}`. Words in all four
  dictionaries (`commerce`, `account`, `stories`, `owner`). Build: `vite.config.ts`, `site.config.ts`, `src/env.d.ts`,
  `vitest.config.ts`.
- Test changes that are not new tests: every database and test-backend call of `create_order`/`createOrder` now
  passes the price the buyer saw (the current price, or null), and two tests that buy through a real provider set
  the seller details first. `e2e/owner-part2.spec.ts` expected "The price shown at the moment of purchase applies"
  with one of nine prices set, which was the behaviour finding 9 called untrue; it now expects the per-pass line.
- Generated, not in git: `supabase/functions/_shared/emails.mjs` is stale; run `npm run emails:bundle` before
  deploying the email functions.

### Checks (27 Nov 2026)
- Fails before, passes after: the new tests were run against a copy of the 26 Nov code (`git archive 435c184`):
  `tests/review-26nov.test.ts` + `tests/db/review-26nov.test.ts` 20 of 20 failed, the new Supabase data-layer test
  failed; `e2e/review-26nov.spec.ts` 18 of 20 failed (the 2 that passed are the 1024 x 768 film checks, a size that
  was already fine); the launch-build scan found 21,636 story lines in a launch build of that code. All pass now.
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: 432 passed in 38 files, 0 skipped.
- Whole Playwright suite on a private build (`BUILD_DIR=<scratchpad>/fix26/build`, port 4626):
  `BUILD_DIR=… E2E_PORT=4626 nice -n 19 npx playwright test`: **173 passed, 17 skipped, 0 failed** (28 min). Every
  skip is a check that runs once, in the other screen size, and passed there (15 as before, plus the two new
  build-file checks, desktop only). The first full run had 2 failures, both the outdated `owner-part2` expectation
  described above; after updating it the whole suite was run again from the start.
- Looked at by eye (`qa/out/fix26/`, English and Arabic, 390 and 1440 px, the film at 844 x 390 and 1024 x 768):
  owner's public request with its matching order, the confirm step, the refund done; the family's payment history
  with the refund; checkout "price changed"; classroom library with nothing open and after the trial; locked story
  on the class screen; home teaser per length. Fixed from them: in Arabic the note label "ملاحظة من StoryTime" ran
  into a left-to-right note; the label now sits on its own line.

### Still not proven
- Nothing ran against a real Supabase project: the new SQL is proven in PGlite only; the PostgREST call shapes
  (`p_expected_agorot`, `owner_cancel_for_request`, the refunds read for Payment history) only through the stand-in.
- The refund email was rendered and its text checked, not sent. Safari/WebKit and a real phone held sideways not
  tried. Native readers have not seen the new words in any language; Hebrew and Danish screens of this fix were not
  looked at (the compiler proves every key exists).
- No fresh reviewer has looked at these fixes yet.

## Recheck fixes (27 Nov 2026)
The four small points of `docs/reviews/fixes-recheck-27nov.md` (N1 to N4), each fixed at its cause with a test that
failed on the code before the fix and passes now. Nothing committed.

- **N1, the classroom film on a phone held sideways.** On a screen wider than tall and at most 32rem (512 px) high,
  the classroom film page now fills exactly the screen's height (`film.css`, the `watch-room` rules): the classroom
  bar and test-mode notice get slimmer (buttons stay at least 44 px), the way back sits beside the film, the time bar
  joins the row of 48 px buttons, and the film is as tall as the space left (container units). The frame never gets
  narrower than its control row (25rem); a narrower picture is shown whole, centred. Full screen still fills the
  screen. Picture width in the test build (with the test-mode notice): about 436 px at 844 x 390, 409 px frame at
  667 x 375, about 280 px at 568 x 320 (before: the controls ended near y = 600 at 844 x 390). 1024 x 768 and
  1920 x 1080 keep the earlier layout. The first fix's "never below 28rem" floor is gone on these screens, because it
  was what pushed the controls off the screen; `e2e/review-26nov.spec.ts` now checks the film fits the height instead.
- **N2, locked story doors on the class screen.** In classroom mode a locked story's four doors keep their pictures
  and lock but are no longer links (`data-state="locked"`), and nothing on the page links to the passes. When nothing
  is open for the class, the page shows the class library's own grown-up note (shared `ClassroomGrownUpNote`, and
  `nothingOpenForClass()` in `classroom.ts`); when other stories are open, the short "this story is locked" note.
  Families outside classroom mode keep the doors to the passes. `e2e/review-26nov.spec.ts` expected the old
  per-story line on the trial-ended story page; it now expects the library note.
- **N3, order numbers glued to a word.** `orderRefMatches()` and, in the new migration
  `supabase/migrations/20261127100000_order_ref_glued.sql` (`create or replace private.order_ref_matches`, same
  signature, execute still revoked), read each hexadecimal run from its start and from just after each hyphen in it.
  "Ref-3F2A1B9C", "Ordre-3F2A1B9C", "Code-…" now match; a number glued with no hyphen ("Ref3F2A1B9C"), a later part of
  the id, too-short or wrong numbers still do not.
- **N4, wording.** `seller_not_set` is a known error code with its own message (`account.errors.sellerNotSet`); a
  price removed during checkout shows `commerce.checkout.priceRemovedLead` ("…was removed…, so it cannot be bought
  right now. Nothing was charged.") instead of "The total is now ‹Price not set yet›". Four languages; Arabic is
  impersonal Modern Standard Arabic.
- Tests: `tests/recheck-27nov.test.ts`, `tests/db/recheck-27nov.test.ts`, `e2e/recheck-27nov.spec.ts` (screenshots in
  `qa/out/n14/`). Fails before: the e2e spec against a build of `git archive HEAD` (84cbe38) failed 12 of 12; the
  database N3 tests failed with the new migration moved aside; the N3 unit test failed against the old rule.
- Checks: `nice -n 19 npm run typecheck` 0 errors; `nice -n 19 npm test` 450 passed in 40 files, 0 skipped. Whole
  Playwright suite on a private build (`BUILD_DIR=<scratchpad>/n14/build`, port 4491): **185 passed, 17 skipped,
  0 failed** (24 min; every skip is a check that runs once, in the other screen size, as before).
- Looked at by eye (`qa/out/n14/`): the classroom film at 844 x 390, 667 x 375, 568 x 320, 1024 x 768 and 1920 in
  English and Hebrew; the locked story on the class screen; checkout with the price removed, Hebrew and English.
- Still not proven: Safari/WebKit and a real iPhone held sideways (`dvh`, container units, `:has`); the new
  migration only in PGlite, not on a real Supabase project; native readers have not seen the new wording; no fresh
  reviewer has looked at these fixes. Noticed, not changed: checkout still lets the family press "Continue" with no
  price, and `price_not_set` then shows the general error (it has no message of its own).

## Site finishing (30 Nov 2026)

Status: the open site work that needs no owner money, account or design decision. Not committed. Neutral tokens only;
no story text, legal meaning, icons, share picture, brand look or landing graph touched; nothing run against a real
Supabase, Resend or payment company; no new packages.

### What changed, in plain words
- **Checkout with no price.** When a pass has no price and a real payment company is connected, "Continue to
  payment" is switched off and a box above it says why ("This pass cannot be bought yet": its price has not been set,
  come back later or look at the other passes) with a "See passes" button. The button names the reason for screen
  readers. The rule is the server's own (`priceBlocksOrder()` in `src/data/rules.ts`, the same test as
  `create_order()`: no price and not the test provider), and the server refusal `price_not_set` stays as the
  backstop. New words `commerce.checkout.noPriceTitle`, `noPriceLead`, `noPriceTestNote` in all four languages
  (Arabic impersonal Modern Standard Arabic, Hebrew without gendered address).
  - **Decision (say if you disagree):** the test checkout, the only one connected today, still lets a family try a
    pass with no price, exactly as `create_order()` allows the test provider by design. Blocking it would have made
    the preview untestable until an owner sets prices in that same browser, and would have changed what four
    existing browser tests check. Instead the test checkout shows one short note: "This pass has no price yet. The
    test checkout still lets you try it; once a payment company is connected, a pass without a price cannot be
    bought." So the switched-off button is seen today only with a stand-in for a real company (below).
- **Hebrew and Danish signed-in screens audited.** `e2e/a11y.spec.ts` now runs every audit and both keyboard walks in
  all four languages (was English and Arabic), adds Settings with a refund in Payment history, the owner's refunds
  screen after a refund is marked done, and checkout with no price through a stand-in real company; every audited
  screen must also have no sideways scrolling. `A11Y_SHOTS=<folder>` saves a full-page screenshot of every audited
  screen. Result: 0 axe violations, no touch target under 44 px, no sideways scrolling, in Hebrew and Danish as in
  English and Arabic. Nothing to fix was found by axe.
- **A test race fixed (`e2e/classroom.spec.ts`).** "Classroom mode (en), phone" failed every time, also on an
  unchanged copy of HEAD: the switch's background save to the account (120 ms in test mode) was cut off by the
  test's next full page load, so "remembered with the account" found nothing. The test now waits until the account
  holds the choice before it reloads (a stronger check, not a weaker one). In real use the in-site links do not
  reload the page, so the save is not cut off.
- **Stand-in for a real payment company in browser tests** (`e2e/stand-in-provider.ts`): serves the built test
  provider with its id changed and `isTest` off, in the test browser only; it fails loudly if the built code changes
  shape. No site code changed for it.

### Looked at by eye (`qa/out/site30/`, 390 and 1440 px)
Hebrew and Danish library, storybook, flat book, film, activity, settings, Payment history with a refund, plans,
checkout (with and without a price, test and stand-in), owner's messages, refunds (open and done) and prices,
classroom storybook, library, book, film and activity; Arabic and English checkout with no price. Right-to-left
layout, mirrored arrows, isolated emails, order numbers and amounts read correctly. Two points for native readers,
not changed (both are typography choices, not faults):
- Age ranges written with an en dash ("גילאי 4–5", "عمر 4–5") show the higher number on the left in right-to-left
  text (the Unicode rule for a dash between numbers). Read right to left this is "4 to 5"; some readers expect the
  numbers left to right ("4–5"). If native readers prefer that, the fix is one isolate or a hyphen in the
  dictionaries.
- An owner's refund note that mixes Latin, Hebrew and Arabic with brackets wraps on a phone with a bracket at an
  odd place (the note is already isolated with `dir="auto"`; on one line it reads correctly). Real notes are usually
  in one language.

### Other "not done" items from the 26-27 Nov sections
- Done: checkout no-price (above); Hebrew and Danish signed-in screens audited (launch readiness and owner part 2
  listed them as not looked at).
- Left, needs the owner or an outside account: a real Supabase project, Resend, a payment company (no real refund,
  credit document or "declined"), the kindergarten privacy promise page (lawyer), the "receipt in the name of" field
  (payment company), icons, manifest and share picture, domain and Search Console, native readers.
- Left, needs Safari/WebKit or a real device (not installed here): iPhone held sideways, VoiceOver.
- Left as a suggestion (a new feature, not a fix): a count of new messages on the owner's tab or dashboard.
- Left for deploy time: `npm run emails:bundle` (the generated email bundle is not in git).

### Checks
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: 454 passed in 41 files, 0 skipped (new
  `tests/checkout-no-price.test.ts`, 4).
- Whole Playwright suite on a private build (`BUILD_DIR=<scratchpad>/site30/build`, port 4730, `A11Y_SHOTS=qa/out/site30`):
  `BUILD_DIR=… E2E_PORT=4730 A11Y_SHOTS=qa/out/site30 nice -n 19 npx playwright test`: **240 passed, 17 skipped,
  1 failed** (21 min; 258 tests, was 202). Every skip is a check that runs once, in the other screen size, as before.
  - The one failure: `classroom.spec.ts` "big screen (ar)", the curl (WebGL) book did not turn within 5 s after one
    click, only when it ran beside other tests (both full runs; 1 of 2 in a 2-worker repeat). Run alone it passed
    4 of 4; beside the landing tests 1 of 1; three 2-worker repeats of the whole classroom file 15 of 15. No reader or
    classroom code was changed. Likely cause, not proven: the curl engine ignores a tap while it is still busy
    (`engine.turn()` returns false), which a slow shared machine makes visible. Not changed; worth a look by whoever
    owns the reader (a tap during loading is dropped and the child must tap again).
  - First full run: the same plus the classroom race above (2 failed, 239 passed, 17 skipped).
- New browser checks: `e2e/checkout-no-price.spec.ts` (16: four languages, phone and desktop, stand-in and test
  checkout); `e2e/a11y.spec.ts` grew from 24 to 64 runs (both screen sizes).

### Still not proven
- The switched-off "Continue" is proven with the stand-in only; no real payment company exists to try.
- Safari/WebKit and a real iPhone; screen readers; native Hebrew, Arabic and Danish readers of the new words.
- No fresh reviewer has looked at this work.

## Reader: no lost taps (30 Nov)

Status: fixed and checked; not committed. Only `src/reader/curl/engine.ts`, `src/features/reader/Reader.tsx` and a
new browser test `e2e/reader.spec.ts` changed. No test timeout was changed.

### The real cause of the "big screen (ar)" failure
Measured, not guessed. The tap was **not** ignored: `engine.turn()` returned true and the page lifted at once. The
turn itself ran in slow motion. The engine moved a turn forward by at most 50 ms per drawn frame, so a 0.7 s turn
always needed about 14 frames. In the test browser the book is drawn by software WebGL on the CPU; at 1920 px on a
busy machine frames came 450 to 730 ms apart, so one turn took 7 to 11 s and the test's 5 s wait ran out (same
classroom Arabic flow, 3 browsers at once plus CPU load: 6 of 6 turns took 6.9 to 11.2 s before; 1.2 to 2.2 s after).
On a slow tablet the same thing made a child's next press seem to do nothing.

While looking, four real ways to lose a press were found and fixed:
1. A press while the book was still opening was undone by the opening (curl book) or left the page and the curl
   picture out of step.
2. A second press during a turn was checked against the page the turn was leaving, so Back pressed right after
   Forward on the title page (or Forward right after Back on the last page) was dropped.
3. A press while a hand held the page (a finger drag) was dropped.
4. Back/Forward stayed greyed out for the page being left until the turn ended. Also, found by reading the code
   (not shown by a test): a window resize or phone rotation during a turn laid the book out again at the page the
   turn had left, undoing it; the running turn now lands first.

### The fix
- Engine: a turn in the air follows the wall clock (the 50 ms step stays only for the finger's catch-up and film
  windows), so on a slow device it lands in about its own time with fewer frames. New `heading()` (where the paper
  will rest) and `busy()` (no layout yet, or a hand holds the leaf).
- Reader: a press that cannot run yet (opening, or page held) waits as **one** pending turn in the direction of the
  latest press and runs as soon as the paper is at rest or the book is open. A press during a turn counts from where
  that turn is heading (the running turn lands at once and the next starts, as before). The buttons are enabled for
  the page coming. Same rules for buttons, edge buttons (classroom), keys and taps on the page, curl and flat book,
  left-to-right and right-to-left.

### New test `e2e/reader.spec.ts` (9 runs: phone and desktop, en and ar; classroom on the 1920 px desktop only)
Press while opening; Forward then Back at once on the title page (both turns seen); two quick Forwards; Forward while
the page is held, run when let go; a turn with frames 400 ms apart lands in under 3.5 s; Back then Forward at once on
the last page. Against a build without the fix: every curl and classroom run failed (and the phone flat runs), and
each curl step failed on its own when run separately; with the fix all pass.

### Checks
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: 454 passed in 41 files.
- Private build `BUILD_DIR=<scratchpad>/reader30/build`, port 4732. Reader and classroom specs 5 times in a row,
  3 workers, on the shared machine with Blender renders running (load average 10 to 14):
  `BUILD_DIR=… E2E_PORT=4732 nice -n 19 npx playwright test e2e/reader.spec.ts e2e/classroom.spec.ts --workers=3`:
  **17 passed, 3 skipped, 0 failed in each of the 5 runs** (the skips are the one-size-only checks).
- Whole Playwright suite once on the same build: **250 passed, 18 skipped, 0 failed** (23 min; 268 tests, was 258:
  the new spec's 10). "big screen (ar)" passed with its 5 s wait unchanged.
- Turn time under load (classroom Arabic, 1920 px, 3 browsers plus 4 busy CPU loops): before 6.9 to 11.2 s
  (15 frames each), after 1.2 to 2.2 s (2 to 4 frames).

### Not proven
- Safari/WebKit and a real iPhone or tablet (not installed here); a real finger drag (the test uses the engine's
  hold hook in place of a finger).
- A tap on the page area before the book is shown is not handled (there is no page to tap yet; the buttons are).
- No fresh reviewer has looked at this change.

## Fixes from the 30 Nov review (Builder, 30 Nov 2026)

Status: all nine findings of `docs/reviews/site-review-30nov.md` fixed at their cause, each with a test that failed on
a build of the unchanged code and passes now (Fixes table at the end of the review). Not committed. No new packages.
`src/studio3d/`, `docs/film/`, `docs/previews/` and `content/` not touched.

### What changed, in plain words
1. **Turning the phone or tablet keeps the same page.** The reader now converts its place between one page and an
   open book (the first page that was showing stays in view) instead of copying the number. A page still turning
   lands first, and if it was an auto-flip the voice is told the converted page. (`Reader.tsx`)
2. **A phone held sideways shows all the words.** Below a 420 px book area the reader shows one page across the whole
   area instead of two 234 px pages; on such a wide page the top and bottom margin and the natural type size follow
   its short side (upright and square pages are exactly as before; the minimum type sizes are unchanged). Checked in
   the browser, every story in all four languages: before, 832 pages (English and Arabic alone) had hidden words at
   844 x 390; now none at 844 x 390 or 667 x 375 at the normal text size. Where a family picks a larger text size and
   the words still cannot fit, a fade and a visible **"More"** button (new word `stories.reader.moreText`, four
   languages) show the rest; it disappears once the last line is in view. (`layout.ts`, `zone.ts`, `PageView.tsx`)
3. **Back works at once after a swipe**, like after a button press. (`Reader.tsx`)
4. **Test checkout, price removed while open:** it now says that this is the test checkout, that it still lets the
   pass be tried, and that a real payment company will refuse a pass without a price (new `priceRemovedTestLead`).
   The "cannot be bought right now" line stays for a real company. (`checkout.tsx`)
5. **The reason comes first:** the no-price notice (and the test note) now sit right after the summary, above the
   terms tick box.
6. **No "other passes" when none has a price:** the notice then says the prices are not set yet, please come back
   later, with a "Go to the library" button (new `noPriceNoneLead`). With another pass priced it keeps "look at the
   other passes" and "See passes". Arabic is impersonal Modern Standard Arabic; Hebrew without gendered address.
7. **Listen pressed during a turn** reads the page being turned to (before: the page being left, or one page too far
   from the title page). (`Reader.tsx` `play()` counts from `engine.heading()`)
8. **`window.__reader` only in test builds:** new build flag `__TEST_HOOKS__` (vite.config.ts, vitest.config.ts,
   `src/env.d.ts`), false in a launch build like `__TEST_BACKEND__`.
9. **Flat book (reduced motion): a tap on either half of the page turns it**, mirrored for Arabic and Hebrew; taps on
   the words and buttons do not turn.

### Tests added or changed
- New `e2e/review-30nov.spec.ts` (24 runs, 18 run and 6 one-size skips): findings 1, 2 (all of b02 sideways at three
  phone sizes, and the "More" button), 3, 7, 9. Against a build of the unchanged code all 18 failed; against the
  fixed build all pass.
- `e2e/checkout-no-price.spec.ts`: the notice is above the tick box; with no pass priced, the new words and the
  library button; a new test with another pass priced (24 runs, was 16). All failed on the unchanged build.
- `e2e/recheck-27nov.spec.ts` N4: expects the test-checkout words and now also presses Continue and reaches the test
  payment page (the words promise that). Failed on the unchanged build.
- `e2e/stage4b1.spec.ts`: the launch build has no `__reader` in any file (failed on a launch build of the unchanged
  code, passes now); the served test build does have it.
- Unit: `tests/zone.test.ts` (every story and language fits on a sideways phone page; failed on the old layout code),
  `tests/layout.test.ts` (sideways stage), `tests/checkout-no-price.test.ts` (new words in four languages).

### Checks
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: **511 passed in 41 files**, 0 skipped (was 454).
- Whole Playwright suite on a private build (`BUILD_DIR=<scratchpad>/fix30/build`, port 4743, the default base path,
  shared machine with a Blender render running): `BUILD_DIR=… E2E_PORT=4743 nice -n 19 npx playwright test`:
  **276 passed, 24 skipped, 0 failed** (24.5 min; 300 tests, was 268). Every skip is a check that runs once, in the
  other screen size. First run, nothing re-run.
- Before/after: the new and changed browser tests were run against a build of the unchanged code
  (`<scratchpad>/fix30/before`, and `before-launch` for the launch-build check): all failed there, each on its own
  finding (for example: page 12 shown instead of 6 after rotating; Back still off 1 s after a swipe; one page too far
  after Listen from the title page; the notice 284 px below the tick box).
- Browser walk through every story, four languages, flat book (scratchpad script, not a suite test): normal text
  size at 844 x 390 and 667 x 375, no page with hidden words. At the largest text size on 844 x 390 some pages still
  cannot fit (as the zone rules allow); the "More" button shows there.

### Looked at by eye (`qa/out/fix30/`)
Reader page 6 sideways (844 x 390) and upright (390 x 844), en and ar; the "More" button sideways at the largest
text, en and ar; the open book after rotating a tablet (Arabic page 6 on the right, as Arabic reads); checkout with no
pass priced (en, ar; phone upright, phone sideways, desktop), with another pass priced (en, ar; phone and desktop),
and the test checkout after the price was removed (en; 390 and 1440).

### Not proven, and found along the way
- Safari/WebKit and a real iPhone: rotation was simulated by resizing; the reader still ignores the side safe areas
  of an iPhone held sideways (the page text keeps about 38 px from the edges; not checked against a notch).
- A real finger swipe (the test uses mouse pointer events on the curl canvas; the flat-book tap uses touch on the
  phone run).
- Found, not changed (outside the findings): on an Arabic phone, pressing Listen changes the bottom bar's height by
  about 4 px (the longer "Pause" word wraps the auto-flip switch), so the book is laid out again and a page turning at
  that moment lands at once. Harmless now that Listen counts from the page being turned to; a fixed height for that
  row would avoid the re-layout.
- Suggestion, not done: while listening on a page that needs the "More" button, the marked word is not scrolled into
  view.
- The real-payment-company path when a price is removed during checkout is still unreachable in local test data.
- No fresh reviewer has looked at these fixes yet.

## 30 Nov 2026 (evening): switch to AI pictures, approved look, backbone plan
- The owner rejected the code drawings ("terrible") and changed rule 1: "AI pictures and films are allowed with my
  Google key." Route: Google AI Studio, Nano Banana Pro (`gemini-3-pro-image`) through `scripts/nanobanana.py`
  (reads the key from `GEMINI_API_KEY` or `GEMINI_KEY_FILE`; the key is never in git). Veo is not on the key yet
  (probably needs billing; needs his yes and a limit).
- The first test (Sami and Grandpa sheet, A04 pages 1, 5, 9) was approved as THE look:
  `docs/film/reference/approved-look-30nov/`. Free allowance only; about 2 minutes for 4 pictures.
- The code-drawn A04 film was stopped unfinished; its plan files stay in `docs/film/a04/`.
- The 30 Nov site-review fixes (9 findings) are committed and on the preview (511 unit tests, 276 browser tests
  passed). Not yet looked at by a fresh reviewer; no Safari or real iPhone check.
- New backbone plan: `docs/MASTER-PLAN.md` (the 22 Nov plan is in `docs/archive/`). Next is Step 1 (the recurring
  family), after his answers to Part E questions 1 and 2.

## 30 Nov: cast approved
- The owner approved all nine character sheets and the group picture ("approved the drawings and characters").
  `docs/film/cast/CAST.md` is marked approved and lists each core id (`core-sari` … `core-lulu`) with names in all four
  languages. Teacher Layla stays as drawn, without a headscarf.
- Name fixes: Hebrew הלה (not האלה), Hebrew ליילה (not לילה), Danish Maja, Danish "Layla" without "Frøken".
- Label-free style reference: `docs/film/reference/approved-look-30nov/a04-sheet-nolabels.jpg` (the SAMI and GRANDPA
  labels painted over in the cream background). Send this one with future pictures.
- `src/cast/cast.ts`: Miss Salma is now Teacher Layla (id kept as `salma`, used by studio scenes); Sari added; the old
  Maya sheet redone to the approved Maya; Lulu, Hala, Karim, Widad and Nabil colours moved toward their sheets. Amir has
  no `cast.ts` sheet yet. Typecheck clean; 511 unit tests passed.
- Next: part B of the batch plan (`docs/story-room/CAST-MAP.md`, who plays in which story).

## 30 Nov 2026 (night): the cast is in all 45 stories
- `docs/story-room/CAST-MAP.md` (owner approved, with the family facts and the age rule) decides who plays in each
  story. All 45 stories were recast in four languages (commits 9a17775, ea62f3f, 59a767a).
- Reviews per language (Arabic, Hebrew, English+Danish+series consistency) found 32 issues; all fixed in b36f65d.
  New guard: `tests/old-names.test.ts` fails if any replaced name returns in any language. 556 tests pass;
  `storytool.py check` clean.
- Recurring guests with sheets: Maya's mother (builder), Amir's father (baker) in `docs/film/cast/`.
- Homes rule (CAST-MAP): Sari and Maya in the same block of flats; Amir in the old-town lane with the red door; the
  village house is Teta and Jiddo's.
- Arabic style guide §1.5 now allows the cast names تيتا وداد and جدو نبيل (native editor to confirm).
- Open: no native reader has seen the new Arabic and Hebrew wording; a09's bakery is drawn as a village bakery.
- Next: the first fully illustrated book (master plan Step 2 pilot).

## 30 Nov 2026 (late): Book pictures, the first illustrated book (B03 "The Chalk Sun")
- All 13 pages drawn with Nano Banana Pro and in the reader (test backend only):
  `content/stories/b03/pages/01..13.webp` (896 x 1200, 3:4, webp quality 80, about 0.8 MB in all); `story.json`
  `pages[].image` points at them. The local loader (`src/data/local/content.ts`) serves them as hashed build files only
  after the access check; a launch build carries none (the rule-6 scan in `e2e/stage4b1.spec.ts` now also compares
  every built file's bytes with every story picture, recording and film, and checks the test build is not blind).
- How a page is drawn: `scripts/book-pages.py STORY OUTDIR [PAGES] --try N --extra-ref <approved page 1>` (key from
  `GEMINI_KEY_FILE`, run with `python3 -I`; `NOTE="..."` adds a per-page line for a redraw). It builds the prompt from
  the template in the script: approved look → the story's fixed place and props (`STORY[id]`) → ONLY the characters
  the art note names, with their sheet look and the story's costume pieces (Maya's sun hat, Sari's helmet) → the art
  note without its "Calm area" sentence → the calm band (top or bottom HALF, from `zone.v`; faces and action in the
  middle two-thirds of the width, because a phone crops the sides) → no words or numbers. References sent: the
  label-free style sheet, `a04-p5.jpg`, the named characters' sheets, the story's approved page 1 (and for the
  finished-sun pages, page 11; for the plain-sun pages 3-8, page 2). For a new story, add its `STORY[...]` entry (place, props, costume) and any new core
  character to `CORE`.
- Cost and time: about 16 s per call, free allowance, no refusals. 43 calls for 13 pages over three rounds.
  Round 1: 23 calls. Round 2: per-page sun stage in the template (`STORY[id]['stage']`), calm band raised to half
  the page, 14 calls (pages 1-6, 8, 9). Round 3 (coordinator approved up to 3 more for pages 1, 4, 5): 6 calls
  (page 1 tries 5-7, pages 4 and 5 try 5-6). Finals: 1:t6 2:t3 3:t4 4:t5 5:t6 6:t4 7:t1 8:t4 9:t3 10:t2 11:t1 12:t2
  13:t2. What worked: a LOW raised ground-floor balcony for Baba Karim (a first-floor one always lands in the top
  third); sending the clean page-2 sun as a reference for the no-beam pages; for anger, "a soft warm-red colour wash
  behind her, no glow around her body, no flames, exactly ONE Maya".
- Looked at every page at 390 and 768 px and every spread at 1440 px, English and Arabic (`qa/out/b03-book/all/`,
  file names `<lang>-<width>-pNN`, NN = book position; at 1440 a position is a two-page spread):
  - Pass everywhere: pages 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13. Page 4 now has one Maya and a soft red wash, no
    flames. Page 5: Baba Karim's face is clear of the words at all sizes. Page 9: the lowest beams sit under the
    words on a phone; left as it is (the sun, the grey beam and both children are clear).
  - Borderline, page 1 (English at 390 px, and 1440 px): Baba Karim's face sits in the soft fading edge of the words'
    paper wash, visible but paler. Clear in Arabic at 390 and at 768. Tries 6 and 7 came out the same.
  - Borderline, page 3 at 1440 px: Maya's face (left edge) is in the fading edge of the wash; clear at 390 and 768.
  - Other drift: on page 8 the stripe is faint; on pages 3-8 the tyre stripe sometimes runs beside the sun more
    than through it; page 5's sun has short beams again; on page 5 Maya points at Sari rather than at the stripe.
  - Pictures were checked by me only (faces, clothes, extra or duplicated people, hands, no text); no Haiku checker
    or fresh reviewer yet. Rejected tries: Baba Karim copied into page 8 from a reference, Maya drawn twice (page 4),
    flames (page 4).
- Checks: typecheck clean; 556 unit tests pass; reader e2e (reader, stage4b1 incl. the rule-6 scans, stage4c, recheck-27nov, b03-book) 40 passed, 6 skipped (desktop-only checks on the phone project) (`tests/stage4c-local.test.ts` now allows a whole illustrated book);
  `e2e/b03-book.spec.ts` (sign-up, test pass for 4-5, B03 at 390/768/1440 in English and Arabic, every story page
  has its loaded webp, screenshots) passes; after rounds 2 and 3 it passed again (2 of 2; it now also shoots every page at every size), unit tests and typecheck rerun.
- To open it on the preview: sign up (any email, test mode), pick ages 4-5, start the trial, then buy a test pass for
  ages 4-5 (B03 is not one of the three trial stories), open "The Chalk Sun". Preview republished 30 Nov.
- Screenshots (git-tracked, forced past the qa/out ignore): `qa/out/b03-book/` (cover, page 1, middle, last at 390,
  768, 1440 px, English and Arabic; at 1440 px "page1" is the spread of pages 2-3) and `qa/out/b03-book/all/`.

## 1 Dec 2026: B03 pictures, rebuild round (location bible, hat, QC) — STOPPED at the Google spending cap
Owner's complaints on B03 (30 Nov): nonsense architecture (a balcony with no door, a different building on every
page), Maya's hat with hair coming through it, many small uncaught mistakes, and flat cheap colour instead of the
approved A04 golden look.
- **Location bible (done):** `docs/film/places/PLACES.md` plus five pictures of ONE building and its courtyard
  (`block-establishing`, `block-terrace`, `block-entrance`, `block-courtyard`, `block-drawing-spot`, all `.jpg`):
  a low two-storey honey-cream Mediterranean block, terracotta roof, teal-green shutters; Sari's family's raised
  ground-floor terrace with a clear glass door into the flat (left); arched teal door with three steps (centre);
  Maya's shuttered windows (right); lamp post left of the steps, olive tree and bench right; sandstone paving; low
  golden sun from the left. All five drawn first try and consistent with each other.
- **Maya's hat (done):** `docs/film/props/maya-sunhat-sheet.jpg`. Fix: in hat stories her ponytail is LOW at the
  nape and comes out below the brim; solid crown. It held on all four new pages drawn.
- **QC checklist (done):** `docs/film/places/QC.md`, ten items, two passes per page (own look, then a fresh Haiku
  checker given only the picture, the checklist and the references).
- **Script (done):** `scripts/book-pages.py` now always sends the page's location view first, then the style sheet
  and two golden A04 pages (`a04-p5`, `a04-p1b`), the cast sheets, and Maya's hat sheet; the place and light text
  come from PLACES.md; per-page lessons go in `STORY[...]['notes']`; calls are paced (`PACE`, default 20 s); a refusal
  prints its reason. B03 draws with the words' band at the BOTTOM half (`zone_v`), so faces stay in the top half on a
  phone. **When the new pages go in, set every B03 page's `zone.v` in `story.json` to "bottom"** (left as it was for
  now, because the live pages were drawn for the old bands). Art notes in `story.json` now say courtyard, raised
  ground-floor terrace and entrance steps instead of city street, first-floor balcony and kerb (the story text in the
  four languages is unchanged).
- **Pages (NOT done):** 4 of 13 drawn once (`qa/out/b03-v2/p01..p04-t1.webp`). Page 1 passes my look (Maya a little
  small, her face near the half line). Page 2 and 3 fail: the sun has beams too early (stage text has since been made
  stricter). Page 4 fails: flames behind Maya (a no-flames note is now in the script). Pages 5-13 not drawn.
- **Haiku checker (second pass, run on the 4 trial pages):** all four REDRAW. Page 1: Maya's hands and the chalk box
  sit just below the half line (58-64% of the height). Page 2: beams too early. Page 3: beams too early, the stripe
  looks like two tracks, the sun and scooter sit in the bottom half, Maya cut by the right edge. Page 4: flames, the
  sun in the bottom half. Hat rule passed or could not be faulted on all four. These lessons are now page notes in the
  script (`STORY['b03']['notes']`), ready for the next tries.
- **Why it stopped:** Google answered HTTP 429 "Your project is temporarily rate-limited to prevent exceeding its
  monthly spending cap" (status RESOURCE_EXHAUSTED). The key's project has a spending cap, so these calls may not be
  free. Per the rule (429 or billing: stop and report) no more pictures were drawn. One test call ("a red apple") was
  made after the first 429, before its text was seen; it succeeded. Calls this round: 10 pictures (5 places, 1 hat,
  4 pages) plus that test call.
- **Live book unchanged:** `content/stories/b03/pages/` still holds the old 13 pages; the preview was not republished.
  Mixing 4 new pages with 9 old ones would bring back the "different place on every page" fault.
- **Next:** once the owner confirms the key's cost (or raises the cap), run
  `GEMINI_KEY_FILE=... python3 -I scripts/book-pages.py b03 OUT 2 3 4 5 6 7 8 9 10 11 12 13 --try 2`, check each page
  against QC.md, run the Haiku checker, then swap all 13 in, flip the zones, run `e2e/b03-book.spec.ts`, republish.

## Arabic voice copy: full vowel marks (1 Dec 2026)

Status: DONE for the 45 library stories (the author's story is untouched, rule 3).
- [x] Rule F0 written: `docs/story-room/README.md` ("Rule F0") and a pointer in `style-ar.md` §2.1.
- [x] Check: `storytool.py fullmarks` (coverage per story + problems); `check` runs the same rule on titles, pages
      and film lines; `tests/arabic-full-marks.test.ts`.
- [x] Result: 51,628 of 51,628 letters that need a mark carry one (100% in every story); 21 pausal and
      case-ending problems in 13 stories and one gender ending (C15 f14) fixed in the sources, Arabic rebuilt.
- [ ] Not machine-checkable: whether each case ending is the grammatically right one. Every story was read once
      by the Arabic editor helper; a native Arabic editor still has to confirm (open words listed in the report).
- Note: `storytool.py check` still exits 1 only on B03 "image must be null" (the B03 picture work), not on Arabic.

## 1 Dec 2026: Arabic full marks reviewed
- Full تشكيل in every voice copy (commit 49ee8bb; `storytool.py fullmarks`, `tests/arabic-full-marks.test.ts`).
- A second reviewer (6 stories, word by word) found no real grammar errors. Kept by decision:
  - جِدُّو is the cast NAME "Jiddo" (like تيتا), not the MSA common noun;
  - the shadda+sukun on final doubled letters at a pause (about 150 places) is the F7 convention.
- Put on the ElevenLabs pronunciation test (Stage 10): ّْ endings, شْشْشْ, pausal ـةْ, the sound words, and the 7
  grammar questions in the 1 Dec editor report (B15 كبر, هيا + indicative/jussive, A07 أهدأ, C13 خمس رسومات, B04
  فتغني).
- `storytool.py check` still reports "B03 page image must be null" (13 errors): the tool predates book pictures;
  to be updated when the B03 pages are redrawn.

## 1 Dec 2026: landing page rebuilt around the old build's front end (Fable helper)

Why: the owner said the first build's landing page "was much better than the empty, depressed landing page" of the
rebuild. Comparison, with screenshots of both: `docs/landing/OLD-VS-NEW.md`.

What the page is now (`src/routes/landing.tsx`, everything visual under `src/features/landing/`, own stylesheet
`landing.css` scoped to `.lp`, so the app keeps its neutral look and the two do not look alike):
1. **Hero:** the owner's book-mountain picture (the clean plate of his original, copied byte for byte from the old
   branch; which file and why is in OLD-VS-NEW §4), golden light, butterflies, depth with the pointer or the tilt
   of a phone, and the old "walk into the picture" scroll with the rising mist. The art is not mirrored for Arabic and
   Hebrew: the picture slides aside and melts into the sky. The honest "ready today" line stays beside the headline.
2. **Friends:** a wide family picture of the nine approved cast members and their nine faces (crops of the approved
   sheets) with names from the dictionaries.
3. **3D stage:** the old Sari model (`assets/sari.glb`) with its acting code (`sari/`: stand, wave, run, turn with a
   finger, look at the pointer) beside the code-built figures (`HeroStage`, now with labels from the dictionaries;
   sheets maya, lulu, hala, karim, widad, nabil, salma). three.js loads only when the stage nears the screen.
4. **Inside a story:** the old scroll-dealt deck of cards, now four (read, listen, watch, do), with the A04 excerpt.
5. Values, evidence (the same graph), steps, ages, passes with the cancellation link, questions, a closing call.
   Words unchanged except the four story examples, whose names now match the recast stories.

Pictures: 6 Nano Banana Pro calls were made for this page before the spending-cap notice (the family picture twice,
four part cards); none after. They are not book pages (rule 6): they live in `src/features/landing/assets/`. Not
checked by a Haiku checker; small drift seen by eye (Lulu's sandals, Jiddo's trousers).

Rest states (rule 8): `motion.ts` switches motion on only for `(prefers-reduced-motion: no-preference) and
(min-height: 540px)`. Otherwise nothing is pinned or hidden, the butterflies are still, Sari stands and moves only on
a button. No WebGL: Sari's sheet picture and the pre-drawn stills (`src/hero3d/stills/`, redrawn for the seven sheets
on the page with `node scripts/hero/shots.mjs stills --cast=all --ids=...`). GSAP loads after the page's load event.

Fixed along the way: the 3D canvases' names were on a wrapper `<div>` (axe: prohibited attribute); they are now on
the canvas (`HeroStage.tsx`, `SariCanvas.tsx`).

Checks on the final code (1 Dec):
- `nice -n 19 npm run typecheck`: 0 errors. `nice -n 19 npm test`: 561 passed in 44 files.
- Playwright on a private build (`BUILD_DIR=qa/out/lpbuild E2E_PORT=4872`): `landing`, `stage4b1` (rule-6 scans,
  launch build included), `a11y` (axe on every screen, keyboard) and `public`: **110 passed, 4 skipped, 0 failed**.
  New landing tests: hero picture loaded, friends and names, Sari's stage (3D or picture, never empty), the dealt
  cards with motion, and everything visible and unpinned with reduced motion.
- Screenshots looked at, English and Arabic at 390, 768 and 1440 px: `qa/out/landing-compare/sheet-new-*.jpg`
  (frames in `new/`; old build in `old/`, the page before in `before/`; `scripts/qa/landing-shots.mjs` takes them).
  Also looked at: Hebrew at 1440, Danish with reduced motion at 390, the stage without WebGL.
- Lighthouse, mobile profile, median of 3 runs, home page in English / Arabic (`scripts/qa/lighthouse.mjs`):
  - on the published preview (a real host, compressed): performance 98 / 94, accessibility 100 / 100, best practices
    100 / 100, first big picture after about 2.1 / 2.3 s. Search score 66 there only because the preview is hidden
    from search on purpose.
  - on a local launch-style build (no compression, so slower than any real host): performance 75 / 72, accessibility
    100, best practices 100, search 100.
  Files: `qa/out/landing-compare/lighthouse-preview.json`, `lighthouse.json`.
- Preview republished 1 Dec: https://moaadswaed48-ship-it.github.io/StoryTime/next/

Weak points (honest):
- **Weight:** the page is heavier than the word-only page was (about 1.1 MB uncompressed on first load against 0.55
  MB). On the real host it still scores 94 to 98; on a slow phone the Arabic page is the slower of the two.
- **Length:** about 16 phone screens (the plan asked for shorter than 15). The pinned hero and deck add scroll.
- **The code-built figures look flat beside the Sari model.** Kept on the owner's word; worth showing him side by side.
- **Not tested on a real iPhone or in Safari** (no WebKit here): the pinned sections, `svh` units, the tilt effect
  (iOS asks permission for tilt, so it will simply not move there) and 3D speed are unproven on the device that
  matters most.
- **Header and footer are the shared plain ones**, only recoloured; on a phone the header (name, menu, four
  languages, test notice) takes about 230 px above the hero.
- **Fonts are still the system's** (the Arabic font choice is the owner's, U5).
- **New words** in four languages have not been read by a native speaker (COPY-NOTES §6).
- **Hero picture rights:** made with Nano Banana Pro from a MotionSites-style mock-up (old audit R3); to be checked
  before launch with the other AI pictures.
- No fresh-context reviewer has looked at the page yet.

## 4 Dec 2026: landing on phones, truthful picture wording, storytool book pictures, named libraries
Finished from the unchecked work-in-progress commit 34a3ac5 (kept as it was; checked below).
- **Landing header on a phone:** `SiteHeader compact` (landing only): name and the four languages on one row, the
  menu on the next, every link still 44 px tall; the test notice is one small line with a short wording
  (`account.states.testModeShort`, four languages) below 640 px, the full sentence from 640 px. The app's header is
  unchanged. Header plus notice at 390 px: **before 230 px (English, Arabic), 178 (Hebrew), 250 (Danish); after
  126 px in all four.** Headline now starts at 150 px (was 254) and the hero picture at 473 px (was 577), inside the
  first 844 px screen. 768 and 1440 px unchanged (106 px).
- **Wording:** hero note, the "Read" card and the status line now say one book, "The Chalk Sun", has all its
  pictures and the others are being drawn (en, ar, he, da). Titles match `content/stories/b03/<lang>.json`.
- **storytool:** `check` accepts a book whose every page names an existing file in `pages/`; fails on a missing
  file, a path outside `pages/`, a missing `image` field or a half-drawn book. `check` exits 0 (B03 is whole).
  `tests/storytool-images.test.ts` covers it; CHECKS.md updated.
- **Libraries the owner named:** `docs/SKILLS.md`, "Named by the owner (12 Nov), not yet used". Nothing installed.
  The gluestack receipt-printing element was not found on gluestack's pages: ask the owner for the link.
- Scratch scripts `scripts/qa/_measure-tmp.mjs` and `_shots-tmp.mjs` deleted.
- Checks: typecheck 0 errors; `npm test` 567 passed (45 files); Playwright `landing` + `a11y` on a private build
  (`BUILD_DIR=qa/out/lpbuild E2E_PORT=4892`): 83 passed, 1 skipped; `storytool.py check` exit 0. Screenshots looked
  at: `qa/out/landing-fix-3dec/{en,ar}-{390,768,1440}-{top,read-card}.jpg`.
- Not done: no fresh-context reviewer; not seen on a real iPhone.

## 4 Dec 2026: Arabic font, Noto Naskh Arabic (owner's choice, U5)
- **Package:** `@fontsource/noto-naskh-arabic` 5.3.0, pinned, OFL-1.1, installed with `--ignore-scripts` after a full
  read of the packed files (CSS and font files only, no JavaScript, no scripts, no outside addresses; `docs/SKILLS.md`).
  Only the Arabic subset at 400, 500 and 600 is imported (`src/app.css`); nothing is fetched from Google.
- **Where:** `src/app.css` sets it on everything in Arabic (`:lang(ar)`, token `--font-arabic`), steps Tailwind's
  bold/extrabold/black down to 600, sets `font-synthesis-weight: none`, and line height 1.8 for Arabic text sizes.
  Landing (`landing.css`): Arabic titles 600, buttons and labels 500, text 400 with line height 1.8. Reader
  (`paint.ts`, `Reader.tsx`, `PageView.tsx`, `src/ui/fonts.ts`): an Arabic book is measured and painted in Naskh at
  400, and re-measured once the font has loaded. Film captions (`film.css`): `video:lang(ar)::cue`. Lab cards
  (`src/studio/...mount.ts`): Naskh first, never above 600. Emails (`Layout.tsx`, `render.tsx`): Arabic lists
  'Noto Naskh Arabic', then Geeza Pro, Arabic Typesetting, Tahoma, Arial; heading 600, button 500, line height 1.8.
  Hebrew, English and Danish unchanged. Digits stay Western (the subset has no digits; locales use `nu-latn`).
- **Preload:** not added. Arabic landing on the published preview scores the same as before without it (94).
- **Checks:** typecheck 0 errors; `npm test` 567 passed (45 files); Playwright `landing`, `reader`, `a11y`, `emails`,
  `b03-book` on a private build (`BUILD_DIR=qa/out/fontbuild E2E_PORT=4893`): **95 passed, 5 skipped, 0 failed**.
  In the browser (`qa/out/arabic-font/_shots.mjs`, report `report.json`): `document.fonts.check('16px "Noto Naskh
  Arabic"')` true; on the landing, library, B03 page 2 and checkout at 390/768/1440 every visible Arabic element
  computes to Noto Naskh Arabic, the heaviest weight is 600, no horizontal overflow, reader text not clipped.
  Screenshots looked at: `qa/out/arabic-font/ar-{390,768,1440}-{landing-top,library,reader-p2,checkout}.jpg`.
- **Lighthouse** (mobile, median of 3, published preview): Arabic performance 94, accessibility 100, best practices
  100 (LCP 2.7 s, CLS 0); English 97 / 100 / 100. Search 66 only because the preview is hidden on purpose.
  `qa/out/arabic-font/lighthouse-preview.json`.
- Preview republished 4 Dec: https://moaadswaed48-ship-it.github.io/StoryTime/next/
- Not done: not seen on a real iPhone or in Safari; email apps will show Naskh only where it is installed.

## 5 Dec 2026: purchase slip, the "printing receipt" (owner's pick 3A)
- **Owner's words:** option A, "make it just a bit more like a receipt, add the price that has been paid, details,
  make it cool". Mock-up: choices page, option 3A.
- **Where it appears:** the checkout done page (`src/routes/app/checkout-done.tsx`) once the test payment is paid,
  and Settings, payment history: each paid or refunded order has "Show the purchase slip" (`settings.tsx`).
- **Component:** `src/features/commerce/Receipt.tsx` + `receipt.css`. Warm thermal paper (stays light in dark mode),
  deep-teal printer with a slot and a blinking light, torn zig-zag bottom edge, soft warm shadow, monospace figures,
  site fonts for words. Feeds out in small jerks over 1.2 s; still under reduced motion. No sound: `src/audio/synth.ts`
  exists but no site page switches sound on, so the slip is silent.
- **What it shows, all from the order and its pass:** StoryTime; seller with the "Placeholder" tag and the existing
  seller text; story pass, age group, length; start and end dates (from the pass); pass price = `order.amountAgorot`
  with "test, nothing charged" whenever the provider is the test one or the price was a placeholder; VAT with a
  "Placeholder" tag and "shown once the business is registered" (no figure: none is known until registration);
  total; "Test card •• 42" (test provider only); order number; date and time (paid time, dd.mm.yyyy HH:MM); a
  decorative square mark drawn from the order id (encodes nothing, hidden from screen readers); thank-you line;
  "This is a purchase confirmation, not a tax receipt…"; "Save / print" (prints the slip alone through the existing
  `data-print-root` print rules) and "Go to the library".
- **Order number:** `orderRef()` in `src/data/rules.ts` = "ST-" + first 8 characters, now used on the slip, the test
  payment page and Settings so the family sees one number everywhere. `orderRefMatches()` still reads it on the
  cancellation form (unit test `tests/receipt.test.ts`). Owner pages still show the bare 8 characters.
- **Languages:** `commerce.receipt` in all four dictionaries and the schema. Arabic and Hebrew: "4–5" is wrapped
  left to right (`ltrDigits`), dates, amounts and the order number are left-to-right runs.
- **Checks:** typecheck 0 errors; `npm test` 569 passed (46 files, 2 new); Playwright on a private build
  (`BUILD_DIR=qa/out/build-receipt E2E_PORT=4391`): `receipt` (new, 12 tests: price, order number and date on the
  slip in all four languages, again from Settings, placeholder price, reduced motion, print view), plus
  `checkout-no-price`, `account`, `states`, `review-26nov`, `recheck-27nov`, `a11y`: **153 passed, 1 failed**. The
  failure is outside this work: `review-26nov` "classroom film keeps a usable size on short screens (ar)", desktop,
  the film is 770 px tall where 768 is the limit (watch page, not touched here).
- **Screenshots looked at:** `qa/out/receipt/` (`done-*`, `print-mid-*` mid-print frame, `settings-*`, en and ar,
  `-phone` 390 px and `-desktop` 1440 px; `live-preview-en-390.png` from the published preview).
- Preview republished 5 Dec from commit 1f05d6e (built in a clean worktree, so the landing work in progress was not
  published): https://moaadswaed48-ship-it.github.io/StoryTime/next/
- **Live check (5 Dec, 04:15):** on the published preview at 390 px, signed in as the demo account, Plans → 3 months
  → test payment printed the slip (ST-17954A81, ₪0.00 "test, nothing charged", dates, Test card •• 42).
- Not done: no 768 px shots; no fresh-context reviewer; not seen on a real iPhone or in Safari.

## 5 Dec 2026: landing, owner's choice B (about 12 phone screens, nothing removed)
- **Tap-to-open parts** (`src/features/landing/Fold.tsx`): "Why stories like these matter" (graph and research)
  and "Questions and answers". Heading row is one button (44 px or more) with `aria-expanded`, a chevron that turns,
  height eased 250 ms ease-out (instant under reduced motion), panel `inert` while closed, logical CSS so it mirrors
  in Arabic and Hebrew. Closed, the research part still shows a one-line summary and the "sample numbers" label
  (now beside the title, `ImpactChart showLabel={false}`); the questions part shows what it covers. One answer open
  at a time; every question reachable by tap and Tab. The Help page keeps its own `<details>` list.
- **New words, four languages:** `evidence.summary`, `faq.summary`.
- **Cleanup:** removed `inside.status` (repeated the hero note); the passes lead no longer repeats "1, 3 or 12
  months" (the list below shows them). COPY-NOTES updated.
- **Phone only:** hero scroll walk 150 to 130svh, card deck 330 to 250svh (about half a screen per card), section
  padding 3.25 to 2.75rem. Desktop unchanged.
- **Height at 390x844 (with motion / reduced motion):** before en 13,466 px = 15.95 screens / 13.51; ar 12,894 =
  15.28 / 12.70. After en 10,894 = 12.91 / 11.46; ar 10,351 = 12.26 / 10.69. Same on the published preview.
- **Checks:** typecheck 0 errors; `npm test` 569 passed (46 files); Playwright `landing` + `a11y` on a private
  build (`BUILD_DIR=qa/out/lp12after E2E_PORT=4922`): 89 passed, 1 skipped (new tests: keyboard Enter/Space, chevron
  turn, 250 ms, inert, RTL chevron side, reduced motion, one answer at a time). Lighthouse mobile, published preview,
  median of 3: en 98 / 100 / 100, ar 94 / 100 / 100 (CLS 0.073 in Arabic, was 0; still "good").
  `qa/out/landing-12/lighthouse-preview.json`.
- **Screenshots looked at:** `qa/out/landing-12/{en,ar}-{390,768,1440}-{top,evidence-closed,evidence-open,
  faq-closed,faq-open,inside-end,after-deck}.jpg`; live: `live-preview-ar-390-{evidence,faq}-open.jpg`.
- Preview republished from commit 9f01f94 in a clean worktree; live at 390 px the parts open and close, no errors.
- Not done: English is 12.9 screens, a little over 12 (Arabic 12.3); no fresh-context reviewer; not seen on a real
  iPhone. Idea for later: the 3D stage lead ("turn him with a finger") repeats the hint under Sari.

## 5 Dec 2026: book page layouts (words and picture together), piloted on B03

Owner's verdict on the old reader: "terrible… it shouldn't be split like above and below… like the 'tight' wrap option
in Word… the text can overlay a bit of the image where it fades out… margins, like waves." Every page was one band.

**What was built.** Five page layouts, named per page in `story.json` (`layout`, `areas`, `keep`; rules in
`content/SCHEMA.md`, "Page layouts"). Engine: `src/reader/layouts.ts` (`layoutPage`), drawn by
`src/features/reader/PageView.tsx` (real text, each line a positioned span; the paper is an SVG shape with a CSS
blur) and `paint.ts` (the same lines and paper painted into the page-turn texture during a turn only).
- `corner`: the picture fills the page; the words float in a calm corner on a soft rounded pool of paper.
- `split`: first sentences in one calm area, the rest in another (cut at a sentence end, never inside a quotation).
- `wrap`: the words flow round a subject listed in `keep`; each line is as long as the subject leaves room for.
- `wave`: the picture ends in a soft hand-drawn wave (each page its own) and the words sit on the paper past it.
- `band`: the classic band, now kept clear of faces (the type goes down a size before the band covers one).

**Rules the engine keeps** (unit-tested in `tests/layouts.test.ts`, browser-tested in `e2e/book-layouts.spec.ts`):
minimum type sizes of `zone.ts` unchanged; words never on a `keep` box (faces, key action); a layout that cannot fit
steps down (wrap and split to corner, all to band; only the last-resort band may grow over the picture and scroll with
the "More" button); `start`/`end` mirror in Arabic and Hebrew, `left`/`right` stay with the picture, the picture never
flips; ink contrast at least 4.5:1 against what is really behind every line (measured from screenshots with the words
hidden, every B03 page, en and ar, 390/768/1440). `storytool.py check` validates the fields, needs two sentences in
every language on a split page, and enforces variety (no layout on more than half the pages, no three in a row).

**B03 today, and what the redraw should compose for** (one picture serves all four languages, so a one-sided calm
area is pinned `left`/`right`):

| Page | Layout now | On a 390 px phone | For the redraw |
|---|---|---|---|
| 1 | band, top | band | wave, top: lower Baba Karim so the top third is plain wall |
| 2 | wave, bottom | wave | keep: the empty pavement suits it |
| 3 | wave, top | band (heads start at 36 % of the height; the wave needs more room) | wave, top: children lower, top 40 % plain wall |
| 4 | split, top right + bottom | split | keep; leave the wall above Sari plain (no window, no lamp) |
| 5 | wrap, top left (corner when nothing reaches into the words) | corner | wrap: bring the balcony closer so the words really flow round it |
| 6 | wrap, top left, round the balcony | wrap | keep |
| 7 | band, bottom | band | wave, bottom: the sun a little higher |
| 8 | wave, top | wave | corner on a plain sky or wall: today the words cover windows |
| 9 | split, top + bottom | split | keep; clear the bench and scooter from the top strip |
| 10 | corner, top start | corner | keep; move the balcony flowers out of the corner |
| 11 | corner, top end | corner | keep; lamp post out of the corner |
| 12 | split, top right + bottom | split | keep |
| 13 | corner, top start | corner | wrap round the two children on the step, with a plain wall on one side |

**Known weak points.** (1) On a phone the layouts are still mostly "words at the top or bottom", because a 390 px
page has no room for a side column at the minimum type size; the variety there is in the shapes (pools, waves, split,
the wrap on page 6). (2) Only one page (6) shows a true wrap today; the pictures were composed for bands. (3) Pages 1
and 3 are tight: the type goes down a little to stay off the heads. (4) Type size differs between pages (each page
uses the largest size that fits its calm area). (5) Chromium only: Safari was not run here (no WebKit build); the
paper uses an SVG path with a CSS `filter: blur()` on the `<svg>` element and a canvas shadow for the turn, both chosen
because they work in Safari, but that is not verified on a real iPhone. (6) The owner's editor (`ZonePicker`) does not
edit `layout`, `areas` or `keep` yet; they are set in `story.json`. (7) The Supabase data layer does not carry the
layout fields yet (it does not carry `zone` either). (8) Hebrew and Danish were checked by the unit tests only, not by
screenshots.

**Checks (5 Dec).** typecheck clean; `npm test` 585 passed; e2e `book-layouts`, `reader`, `b03-book`, `a11y` passed
(84 passed, 8 skipped in the run that also held `classroom`); `classroom.spec` has two Arabic failures that are
identical at the commit before this work (b02 classroom type size 34.2 against a wanted 41.6, and the film 3 to 5 px
taller than a 1920 x 1080 screen): not caused by the layouts, not fixed here. `storytool.py check`: no errors.
Screenshots of every B03 page, en and ar, at 390, 768 and 1440 px: `qa/out/book-layouts/`. Preview republished
(gh-pages ea1b569) and read back on the live link at 390 px with `node qa/out/book-layouts/live-check.mjs`: every
page reports its layout (en: band, wave, band, split, corner, wrap, band, wave, split, corner, corner, split,
corner). No fresh-context reviewer looked at this yet.

**Working copy.** This work was done in a second git worktree, `/home/user/StoryTime-layouts`, so that the build and
the preview did not pick up the other helpers' unfinished files. Remove it with `git worktree remove` when done.
- **Follow-up (5 Dec, commit 36cbadf):** Sari's lead is now "Meet Sari up close" in four languages (it repeated the
  "Drag to turn him" hint and was false when only his picture shows); new `stage.stillAlt` describes his picture
  when there is no 3D (was "Sari in 3D"). Arabic layout shift: the headline drew on three lines in a fallback font,
  then jumped to two when Naskh 600 arrived (present before choice B too). Arabic pages now preload that one font
  file (`src/root.tsx`). Measured shift on the Arabic hero 0.068 to 0.014; Lighthouse on the live preview: ar 95 /
  100 / 100, CLS 0.019 (was 0.073); en 98 / 100 / 100, CLS 0.006 (`qa/out/landing-12/lighthouse-preview-2.json`).
  Specs: landing + a11y 88 passed, 1 skipped, 1 failed then passed on rerun (axe da classroom storybook on the phone,
  "no h1" timing; a page not touched here). Unit tests: 1 failure and 2 type errors belong to the book-layouts work
  in progress (d430c7b), not the landing. Preview republished from 36cbadf (clean worktree); live at 390 px:
  `qa/out/landing-12/live-preview-{ar,en}-390-sari.jpg`.

## 9 Dec 2026: fixes for the "fake customers" panel (findings 1 to 24)
Full table: `docs/reviews/panel-9dec.md`, section "Fixes". In short, what changed for the next builder:
- **Test stories only in the tests' builds.** `__SAMPLE_STORIES__` (`vite.config.ts`) is on in the tests' builds and the
  dev server, off in the preview (`DEMO_ACCOUNT=1`) and at launch. `SAMPLE_STORIES=0` turns it off anywhere.
  `preview.mjs` no longer writes app folders for sample ids. Unit test `tests/samples-flag.test.ts`.
- **Two headers** (`src/ui/SiteHeader.tsx`): `public` (name, one `LanguageMenu`, Sign in / Free trial, or My library)
  and `app` (`Shell app`: name and the app menu; on a phone `AppTabBar` at the bottom). No language switch in the app
  header: the language lives in Settings. Footer (`SiteFooter`): Cancel a purchase, Help, Contact, then "More"
  (Plans, legal pages); no language picker. Header, footer and tab bar carry `data-site-chrome`; the reader makes them
  `inert` while open.
- **Warm global tokens** (`src/app.css`): the landing's colours are the site's; new tokens `sun`, `sun-soft`, `cream`,
  `leaf`, `teal`, `poppy`, `shadow-soft`, `rounded-card`. Controls (`src/ui/controls.tsx`): pill buttons, `ChoiceGroup`
  as tappable cards (the radio covers the whole card, still a real radio), one `Notice` style (tinted card).
- **One Plans page**: `/app/plans/` redirects to `/plans/` (keeps `?group=`). The grown-up check is "Type the year you
  were born" (`ParentGate`, `isGrownUpYear`), on Settings and checkout. Tests answer `1985`.
- **Not-found**: `NotFoundContent` (`src/ui/NotFound.tsx`) for unknown app addresses and unknown story ids.
  `postbuild.mjs` adds a `?p=` restore line to `404.html`; `preview.mjs` writes a small root `404.html` on gh-pages that
  sends unknown `next/` addresses there (it refuses to replace a root 404.html that is not its own).
- **Numbers with nouns**: `plural(lang, n, forms)` in `src/i18n/plural.ts`; a dictionary entry with a number is a
  `PluralForms` object with the five keys `one, two, few, many, other` in every language (the dictionaries test needs
  the same keys).
- **Preview demo owner**: the demo account opens `/app/owner/` read only (`LocalOwnerApi` refuses writes with
  `demo_read_only`). Launch-build scan extended (`e2e/stage4b1.spec.ts`).
- **Landing**: the "Ready today" note is now at the end of the page (`lp-ready`); phone hero walk 112 svh. **Sari: no
  Run button** (owner's wish). The "And more friends" code figures are unchanged on purpose: the owner keeps them until
  the new 3D family replaces them (finding 13).
- **Films collection**: lists only films that exist; the planned ones are one line under the list (`film-soon`); with
  no film at all it is one card (`films-soon`).
- **Choice cards and tests**: the radio input lies over its card, so tests use `getByLabel(...).check()`; clicking the
  card's text with `getByText(...).click()` is intercepted.
- **Other helpers' files**: the working folder often holds the 3D helper's staged files. Commit with explicit paths
  (`git commit -- <paths>`), and build and test from a clean worktree of the commit.
- **Reader**: title once (cover), "Voice coming soon" once (cover), warm end page (`read-again`, `end-activity`).
- **Checked and live (9 Dec evening)**: typecheck, 596 unit tests, full browser suite green (details under the Fixes
  table in `docs/reviews/panel-9dec.md`); preview republished from 8a8b3be (gh-pages 1fa80e7) and walked live in en and
  ar at 390 px, screenshots in `qa/out/panel-fix/`. The preview does not yet carry the 3D helper's new family stage.
- **Not done here**: finding 21 (B03 pages 4 and 11 and the cover need new pictures: no picture calls in this job);
  finding 23 is the owner's call (the A04 teaser line on the landing); 25 to 32 need the owner, money or a device.

## 9 Dec 2026: the 3D family on the landing page (free route, owner said go ahead)
**What changed for a visitor:** the "And more friends" panel now shows the approved family as real 3D models (Maya,
Amir, Lulu, Mama Hala, Baba Karim, Teta Widad, Jiddo Nabil, Teacher Layla) instead of the flat code-built figures.
Same face chooser, arrows and ten gesture buttons; drag turns a figure, a tap waves. Sari stays the main figure as
the old model on his own stage (a new Sari model exists too, lab only, so he is not on the page twice).

- **LICENCE, must be acted on:** the nine models in `src/family3d/models/` are shaped by Hunyuan3D-2mv, whose
  licence excludes the EU, the UK and South Korea. **Swap them for clean-licence models before any Danish or EU
  launch** (also in `docs/SKILLS.md`, `scripts/3d-pilot/README.md`, `src/family3d/cast.ts`).
- **Code:** `src/family3d/` (`cast.ts` ids, sizes, model and still addresses; `acting.ts` the eleven gestures by bone
  name: idle, wave, dance, bow, cheer, clap, hug, jump, peek, spin, think, no run; `FamilyCanvas.tsx` three.js part;
  `FamilyStage.tsx` + `family.css` chooser and buttons). `src/features/landing/Stage3D.tsx` loads the stage only when
  the panel nears the screen; each model (0.54 to 0.90 MB) is fetched only when its character is chosen.
  Rest states (rule 8): no WebGL shows `src/family3d/stills/<id>-<gesture>.webp` (99 pictures); reduced motion shows
  the 3D model in still poses; a lost WebGL context falls back to the pictures.
- **The old code-built figures** (`src/hero3d/`) are no longer on the landing page; `/lab/hero` still shows them and
  the gesture button pictures still come from `src/hero3d/icons.tsx`. Lab page for the family: `/lab/pilot3d`
  (`?qa=1` exposes `window.__family`).
- **How the models were made:** `scripts/3d-pilot/README.md`, section "The family". The scratch tools (Python venv,
  weights, shapes, build folders) live in the session scratch folder and are not in the repository; the README lists
  the pinned versions to rebuild them. After a model or gesture changes, run
  `node scripts/3d-pilot/capture.mjs <dev url> stills` again.
- **Checks (9 Dec, commit 4a2fb6a in a clean worktree):** typecheck clean; `npm test` 596 passed; e2e landing + a11y
  93 passed, 1 skipped. Panel screenshots en and ar at 390, 768 and 1440 px, looked at:
  `qa/out/3d-family/{en,ar}-{390,768,1440}-friends*.jpg` (`scripts/3d-pilot/panel-shots.mjs` also proves the figure
  moves). Family comparison `qa/out/3d-family/family-compare.jpg`; clip `qa/out/3d-family/three-waving.mp4`.
  Preview republished (gh-pages 2eeb324, built from 4a2fb6a); on the LIVE landing at 390 px, en and ar, the figures
  show, switch and move (`qa/out/3d-family/live/`). Lighthouse mobile on the live preview: en 98 / 100 / 100,
  ar 96 / 100 / 100 (performance / accessibility / best practices; SEO reads 66 only because the preview is hidden
  from search on purpose): `qa/out/3d-family/lighthouse-live.json`.
- **Honest quality (my scores against the sheets):** Teta 7.5, Maya 7, Amir 7, Sari 6.5, Lulu 6.5, Baba 6.5,
  Jiddo 6.5, Layla 6.5, Mama 6. Fronts are close to the sheets. Weak everywhere: mitten hands; backs of clothes are
  one plain cloth colour (no pattern); sides of some heads are patchy (Mama, Jiddo, Sari). Baba's shirt and Lulu's
  dress have small flaps under the arms. Jiddo has no walking stick (it fought the rig); his right hand is a fist.
- **Not done:** no fresh-context reviewer looked at this; the launch-mode build (`BASE_PATH=/`) failed in prerender
  with an "Internal Server Error" page, so Lighthouse was run on the live preview instead (cause not looked into,
  not in the 3D files); Hebrew and Danish panels were covered by the tests only, not by screenshots; iPhone Safari
  not tried (no WebKit here).


## 12 Dec 2026: brand mark, icons, type family, books without pictures, consistency pass (designer)
**What changed for a visitor:** the site has a mark and a face. Every page carries the StoryTime mark; the browser
tab, the home-screen icon and a shared link show it; the three scripts are set in one bookish family; the 44 books
without pictures are a pleasure to read now, each with its own colour and motif.

- **Brand mark, "Dawn book"** (an open book with the golden light rising out of it, beside "StoryTime" in Literata
  600, as an outline). Shapes: `src/ui/brand-mark.ts`; components: `src/ui/Brand.tsx` (`BrandSymbol`, `BrandWordmark`,
  `BrandLockup`). Symmetric, never mirrored; in a right-to-left header the symbol stands on the right and the Latin
  word follows. Used in: public header, app header, classroom bar, language picker (`/`), both not-found pages, the
  purchase slip, and every email (there as text and two coloured boxes: the email tests allow no pictures, email apps
  block them, and there is no public address for one yet). The two directions not chosen and the one-page reasons:
  `docs/previews/brand/` (`directions.png`, `README.md`).
- **Icons and sharing:** `public/brand/` (new `public/` folder; `scripts/postbuild.mjs` moves `brand/` under the base
  path and refuses a build without it). `favicon.svg` (light on a dark tab bar), `favicon-32/48.png`,
  `apple-touch-icon.png`, `icon-192/512.png`, `maskable-192/512.png`, one web manifest per language
  (`manifest-<lang>.webmanifest`: name StoryTime, the language's own description, `lang`, `dir`, start page
  `<lang>/app/library/`, paper and surface colours; all addresses relative, so the same file works under any base
  path), and one share picture per language (`share-<lang>.jpg`, 1200 × 630: the existing family picture fading into
  paper, the mark, the landing headline in that language; mirrored layout for Arabic and Hebrew, the picture never
  flipped). `src/root.tsx` links the icons and the language's manifest; `src/seo/meta.ts` adds `og:image` (+ size,
  type, alt), `og:locale:alternate` and the Twitter large-picture card to every public page. **Redraw all of it with**
  `flock /tmp/claude-0/heavy.lock node scripts/brand/build-icons.mjs` (after the mark, the landing words or the
  family picture change). No AI picture calls were made.
- **Type family:** Literata (English, Danish, and Western digits everywhere), Noto Serif Hebrew, Noto Naskh Arabic
  (unchanged, owner's choice). `@fontsource/literata` 5.3.0 and `@fontsource/noto-serif-hebrew` 5.3.0, pinned, read
  first (`docs/SKILLS.md`), OFL-1.1, only each script's own subset at 400, 500, 600, `font-display: swap`. Tokens in
  `src/app.css` (`--font-sans` is now the book face, `--font-hebrew`, `--font-arabic`), mirrored in `src/ui/fonts.ts`
  for the reader's canvas (`fontFor`, `bookFontReady`). `font-synthesis-weight: none` on the whole site and Tailwind's
  bold steps set to 600: no heading in any script is heavier than 600. Each language preloads one file, the 600
  weight of its own script. The reader now re-measures a book once its face has loaded in every language (it did so
  only for Arabic). Landing titles (`landing.css`) are 600 with a little more line height.
- **Books without pictures** (44 of 45). A page with no picture is a typographic page: `src/reader/typeset.ts`
  (`layoutTypeset`, `typeOrnaments`; pure maths, tests in `tests/typeset.test.ts`), drawn by
  `src/features/reader/TypePage.tsx` and, for the page-turn texture, by `paint.ts` from the same numbers; the look
  (colours, motif) is `typelook.ts`. Warm paper with a breath of the story's colour, wide margins, type 18 % larger
  than over a picture and more line height, the story's motif above the words (on page 1 larger, between two rules:
  the opening flourish), a page number between two short rules, and the motif large and faint in the far bottom
  corner (left in Arabic and Hebrew). No drop cap: Arabic letters must never be split, and no language gets a
  treatment the others cannot have. The same type-size floor as picture pages; a long page on a small phone falls
  back to tighter margins before anything scrolls (all 45 stories × 4 languages × 4 screens fit without scrolling at
  the normal size: unit-tested). The cover is the book's designed cover (colour, fine frame, motif on a disc of
  light) and carries the one note, **"Pictures on the way"** (`stories.doors.noPictures`, four languages), shown only
  while no page of the book has a picture. The end page shows the motif where a picture book shows its last picture.
  Pages turn exactly as in the illustrated book (same reader, same engine). B03, the illustrated book, is unchanged.
- **One motif system:** `src/library/motifs.ts` gives every story a hand-picked motif and colour from its title and
  lesson (12 new emblems in `src/library/emblems.ts`: bird, heart, cloud, star, hand, ball, house, kite, note, wave,
  fruit, boat). The shelf spine, the cover tile (`features/family/Cover.tsx`, now the same design as the reader's
  cover), the storybook page and the typographic pages all read from it. Neighbours on a shelf never share a motif
  or a colour (tested).
- **Consistency pass** (walked at 390 and 1440 px, ar and en: landing, library, story, reader, plans, checkout,
  receipt, settings, help, contact, legal, sign-in, both not-found pages):
  the visitor's phone header was cut off at 390 px in English and Danish and at 360 px in all four languages ("Free
  trial" ran off the screen): now it fits down to 320 px (`scripts/qa/header-check.mjs` measures it; on a phone the
  language button is its globe alone, the name still read out); one pressed state for every button and pill link
  (`src/app.css`: scale 0.975, 150 ms, ease-out, none under reduced motion) and no grey tap flash; the shelf no
  longer leaves a 140 px gap above the books on a phone; notices share the cards' radius; "Show password" is a pill
  like the other controls; the purchase-done page without an order offers the way to the library; the "Got it"
  button no longer breaks in two; the reader's desk is warm instead of grey; emails use the warm palette, pill
  button and the name in the book face.
- **Tests changed:** `e2e/stage4c.spec.ts` (a text-only page is a typographic page, no stand-in; the cover says
  "Pictures on the way" once), `e2e/launch.spec.ts` (share picture and large card on every public page).
- **Scripts added:** `scripts/brand/` (`build-icons.mjs`, `wordmark.py`, `directions-sheet.mjs`), `scripts/qa/`
  (`brand-walk.mjs` walks every page; `book-shots.mjs` photographs a book; `header-check.mjs`; `long-shots.mjs`).
- **Working copy:** this work was done in its own git worktree, `/home/user/StoryTime-brand` (branch `brand-work`,
  pushed to `claude/friendly-hamilton-dsakt5`), because the launch helper was editing the main folder at the same
  time. Its `node_modules` is a hard-link copy. Remove both with `git worktree remove` when done. After pulling this
  work, run `npm ci` in the main folder (two new font packages).
- **Checks (12 Dec, in the clean worktree):** typecheck clean; `npm test` 610 passed (54 files; 8 new in
  `tests/typeset.test.ts`); browser tests `landing`, `reader`, `a11y`, `emails`, `receipt`: 115 passed, 3 skipped;
  `stage4c`, `launch.spec`, `panel-9dec`, `book-layouts`, `b03-book`, `public`, `states`, `support`, `legal`,
  `account`: 113 passed, 15 skipped. On the last run of `landing receipt a11y` one test failed once and passed when
  run again (axe, Danish signed-in screens, desktop: the known "no h1 yet" timing, not a page touched here).
  Screenshots, all looked at: `qa/out/brand/` (`<lang>-<width>-<page>.jpg` for ar and en at 390, 768 and 1440 px,
  15 pages each; `header-<lang>-<width>.png` for the four languages at 320 to 1440 px; the text-only book b01:
  `<lang>-<width>-b01-p{0,1,2,end}.jpg` for ar and en at three widths and `he-390`, `da-390`; `receipt/`).
  **Lighthouse, mobile, median of 3, on the live preview landing:** ar 94 / 100 / 100, en 98 / 100 / 100,
  he 98 / 100 / 100, da 98 / 100 / 100 (performance / accessibility / best practices; search reads 66 only because
  the preview is hidden on purpose): `qa/out/brand/lighthouse-live.json`.
  **Live** (preview republished from this work; `node scripts/qa/brand-live.mjs <preview address> qa/out/brand/live
  --langs=ar,en,he,da` at 390 px): the mark is in the header; the icon, PNG icon, home-screen icon, manifest (in the
  page's language, its four icons) and share picture all answer 200; headlines are set in Noto Naskh Arabic, Noto
  Serif Hebrew and Literata at 600 and the fonts loaded; b01 opens with "Pictures on the way" once on its cover and
  page 1 is a typographic page with no stand-in and nothing scrolling. A page caught in mid-turn at 1440 px matches
  the resting page (`qa/out/brand/live/live-en-1440-book-mid-turn.jpg`).
- **Weak points, honestly.** (1) A book with a sun is a familiar idea for a mark: clean and calm, not surprising.
  (2) Emails carry the name and the mark's golden disc, not the drawn symbol (no pictures in emails yet); the bundled
  email module for the edge functions was not rebuilt (`npm run emails:bundle` before deploying them). (3) Literata's
  "a" and "g" are the two-storey book forms; some early-reader books prefer the one-storey forms. (4) The plum and
  blue covers are a little dusty next to the warm ones. (5) No drop cap (see above); the opening flourish is the
  motif between two rules. (6) Safari on a real iPhone was not run (no WebKit here): the mask-image ornaments, the
  SVG favicon (Safari uses the PNG and the home-screen icon) and the fonts are standard, but unverified there.
  (7) The share picture is checked as a file and as tags, not inside WhatsApp or Facebook (the preview is hidden from
  them); the tags name the preview address until `SITE_ORIGIN` is set. (8) No fresh-context reviewer looked at this.
  (9) Checkout and the settings page were walked but only lightly changed; the owner's area and classroom mode were
  not walked. (10) `scripts/serve.mjs` has no `.webmanifest` type of its own unless the launch helper's change
  covers it (it does on the branch now).
- **13 Dec 2026, follow-up (designer): classroom, lighter fonts, checks.**
  - **Classroom mode on a page without a picture** (`src/reader/typeset.ts`): such a page already fills itself with
    large words, so 1.3 times larger cannot fit. The classroom now reaches for the largest size the page holds,
    gives up the wide margins when that buys 5% or more, and never goes below the classroom floor while the words
    fit. `e2e/classroom.spec.ts` asks a typographic page for what it asks of the long Arabic page (at least 5%
    larger and at least the floor); picture pages still must be 1.3 times larger. New unit test in
    `tests/typeset.test.ts`.
  - **Fonts load lighter, the look is unchanged** (`src/fonts/fonts.css`, `src/root.tsx`, `src/app.css`,
    `src/ui/fonts.ts`; method in `docs/SKILLS.md`). Every font file names the characters it holds, so a page fetches
    only what it shows. Arabic loads small files first (`src/fonts/naskh-*.woff2`, 27 KB a weight instead of 55 KB,
    made by `scripts/brand/subset-fonts.py`; the full file stays for rare characters). Latin inside Arabic text
    (digits, full stops, a company's name) uses one Literata file for every weight (`'Literata Aside'`). An Arabic
    page now fetches 4 font files, about 106 KB, instead of 6, about 230 KB. The landing preloads its headline
    weight only; every other page also preloads its text weight (Arabic: plus the one Literata file), so words no
    longer jump when the font arrives. While Literata loads, the device's own serif stands in, resized to
    Literata's measurements (Georgia, Noto Serif, Times New Roman). Arabic and Hebrew have no such resized stand-in
    (no published measurements for the system fonts): on a very slow phone their text can still re-flow once.
  - **Lighthouse, launch build, phone profile, median of 3, served by `scripts/qa/serve-cloudflare.mjs`**
    (`qa/out/brand/lighthouse-launch-13dec.json`; performance / accessibility / best practices / search):
    en landing 92 / 100 / 96 / 100; ar landing 91 / 100 / 96 / 100; en plans 100 / 100 / 96 / 100; ar plans
    100 / 100 / 96 / 100; en privacy 100 / 100 / 100 / 100; ar privacy 100 / 100 / 100 / 100. Layout shift 0 to
    0.005 everywhere (privacy pages were 0.2 to 0.3). Before, same machine: 92, 88, 100, 100, 89, 88. What is left
    on the landing is its picture arriving after the scripts (3.4 s in the simulated slow phone), not fonts.
  - **Checks (clean worktree):** typecheck clean; `npm test` 610 passed, then 611 with the new test; full browser
    suite (phone and desktop, with `launch-build.spec.ts` and `classroom.spec.ts`): 346 passed, 44 skipped, 2 failed:
    the classroom test (fixed above) and the Hebrew signed-in accessibility scan, which caught the flat book's page
    fade half-way (grey words) once. Re-run of `classroom a11y reader stage4c book-layouts` on the fixed build:
    92 passed, 6 skipped, 0 failed.
  - **Preview republished** (gh-pages 4532a1d, built from 4da4ba7) and checked live at 390 px in ar, en, he, da with
    `node scripts/qa/brand-live.mjs <preview address> qa/out/brand/live --langs=ar,en,he,da`: mark, icons, manifest,
    share picture, fonts (Arabic pages load the small files and the one Literata file), the text-only book b01
    (cover note once, typographic page 1), B03 page 1 with its picture, and a receipt from the test checkout. All
    passed; pictures in `qa/out/brand/live/`. The receipt pictures are taken while the slip is still sliding out.
  - **Main folder:** `npm ci` run on 13 Dec; the installed fonts are the pinned 5.3.0.
  - **Still open:** Safari on a real iPhone not run; no fresh-context reviewer; the accessibility scan after a page
    turn in the flat book should wait for the fade to end (`e2e/a11y.spec.ts` line 175), it fails about once in
    several runs.

## 12 Dec 2026: launch build and launch checks (launch helper)
Full report: `docs/reviews/launch-readiness-12dec.md`. What the next builder needs:
- **The launch build failed** ("Internal Server Error" at pre-render) whenever `BUILD_DIR` was outside the project: the
  server half of the build could not find React and the other packages. `scripts/build-dir.ts` now links the project's
  `node_modules` into any such `BUILD_DIR` before the build (`react-router.config.ts`). No more manual link needed.
- **`e2e/launch-build.spec.ts`** (phone project, runs in the full suite, about 2 minutes): builds the launch build in a
  fresh temp folder (base `/`, `SITE_ORIGIN=https://storytime.example`, stand-in Supabase, `DEMO_ACCOUNT=1`), checks the
  refusal, the files (story text and media, test backend, demo account, test hooks, test payment page, unmarked
  placeholders), search tags, the Cloudflare layout, headers, content policy, and a network log of seven visits
  (`qa/out/launch-12dec/`). `LAUNCH_BUILD_DIR=<dir>` checks an existing build. The old launch scan moved here from
  `e2e/stage4b1.spec.ts`; the shared scan code is `e2e/story-scan.ts`.
- **Content policy in every page** (`scripts/security.ts`, applied by `scripts/postbuild.mjs`), preview included: a
  `<meta http-equiv="Content-Security-Policy">` with the hashes of the page's own inline scripts. If a page ever needs a
  new outside address (a payment company's page in a frame, an analytics host), it must be added in `contentPolicy()`,
  or the browser blocks it. Media and pictures are never inlined as `data:` any more (`vite.config.ts`
  `assetsInlineLimit`), so the policy allows recordings and films only from files, `blob:` and Supabase.
- **Cloudflare files** (`_headers`, `_redirects`) are written into builds served from `/` only. To see a build the way
  Cloudflare serves it: `BUILD_DIR=<dir> node scripts/qa/serve-cloudflare.mjs --port=4391`.
- **Test payment page**: a not-found page in a launch build (`src/routes/app/test-pay.tsx`). New plain message when the
  database refuses test payments or no payment company is connected (`paymentsNotConnected`, four languages). Sign-in
  has its own description (`signInMeta`).
- **3D family test hook** (`window.__family`) is now behind `__TEST_HOOKS__`, so it is not in a launch build.
- **For the brand helper:** the new fonts cost the landing 5 to 9 Lighthouse points and cause a 0.2 to 0.3 layout shift
  on the legal pages (Arabic landing 88, Arabic privacy 85, English privacy 90): options in the review, section 5.
- **Checks:** see the review and the "Checks" line below.
- **Checks (12 Dec, clean worktree):** typecheck clean; `npm test` 610 passed; full browser suite on a private test
  build: 327 passed, 6 failed; the 6 were the launch spec's build time limit and a `data:` test video blocked by the new
  content policy (both fixed in bbbbb52, re-run: launch spec 16/16 and the reader walk-throughs pass) and
  **`classroom.spec.ts` "classroom mode (en)" on desktop (classroom font 38.9 px, test wants more than 49.1 px)**: it
  passes on 149970e and fails on the brand helper's 5111bde alone (consistency pass), so it is theirs to fix. Axe on the
  launch build's public pages: 16/16, zero violations. Lighthouse: see the review. Main folder `node_modules` still
  has the fonts at 5.3.1 while `package.json` pins 5.3.0: run `npm ci` when no test is running.
- **Preview not republished:** my changes do not change what a visitor sees there (the content policy only), and the
  branch now carries the brand helper's unchecked work with the failing classroom test; republish after their check.
