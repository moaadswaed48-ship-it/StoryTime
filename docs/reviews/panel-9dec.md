# "100 fake customers" panel, 9 Dec 2026

Run on the live preview `https://moaadswaed48-ship-it.github.io/StoryTime/next/` with Playwright (Chromium; iPhone 13 profile at 390 x 844, desktop 1440 x 900), languages ar, he, en, da.
Nothing in code was changed. Screenshots: `qa/out/panel-9dec/` (`m-<lang>-<page>.png` full pages, `s-<page>-<lang>-<width>-NN.png` scroll shots, `rd-<lang>-390-NN.png` reader pages, `pay-en-*.png` checkout, `sheets/` contact sheets).

## Honest limits of this run
- Chromium only. WebKit is not installed here, so **no real Safari or iPhone check was done** (still open since 12 Nov).
- All pages in all four languages were captured and measured (direction, horizontal overflow, console errors, failed requests: none of the 44 page loads had horizontal scroll or a wrong `dir`). I looked at the pictures closely for **en and ar** (phone and desktop) and for the **landing in he and da**. The other he/da screens were measured and read as text, not studied by eye.
- The preview opens signed in with three passes, so a first-time visitor's sign-up and sign-in were not walked. The owner area refuses the demo account (finding 15), so it was not reviewed.
- Native speakers have not read Arabic, Hebrew or Danish; my Arabic grammar remarks are from reading, not from a native reader.

## Counts

| Severity | Count |
|---|---|
| Serious | 8 |
| Medium | 15 |
| Small | 9 |
| **Total** | **32** |

| Type | Serious | Medium | Small | Total |
|---|---|---|---|---|
| Logic (wrong place, mixed up, repeated) | 2 | 3 | 3 | 8 |
| Design (cheap, hierarchy, hard borders) | 0 | 4 | 2 | 6 |
| Missing (dead ends, empty states, no feedback) | 5 | 4 | 2 | 11 |
| Content (wording, placeholders, claims) | 1 | 3 | 3 | 7 |
| Technical (broken, a11y, speed) | 0 | 1 | 1 | 2 |

Fixable in code now: findings 1 to 24 (8 serious-or-medium blockers are 1 to 5, 6 to 16). Needs the owner, money, or a real device: findings 25 to 32.

## What works (so the list below is read in proportion)
- The B03 book is the strongest thing on the site: 13 illustrated pages plus an end page turn cleanly in ar and en, no console errors, text size buttons at 44 px, RTL reader mirrored correctly (next is the left arrow in Arabic), pictures are warm and mostly consistent (`rd-en-390-*.png`, `rd-ar-390-*.png`).
- Arabic uses Noto Naskh Arabic at 400/500/600 only, Western digits, logical RTL everywhere measured. No page scrolls sideways at 390 px in any language.
- The test checkout reaches a handsome printed-receipt confirmation with Save / print (`pay-en-4done.png`). HANDOFF still says receipts are "NOT built" (line 118): that note is out of date.
- The honest "coming soon" and "Placeholder" markings are mostly present; I found no invented prices, reviews or counts.

---

# A. Fixable in code now

### 1. SERIOUS, logic/content: test "Sample" books sit among the real stories
- Persona: skeptical parent; the owner. Page: `/en/app/library/` (all widths, all languages). Screenshot: `lib-list-en-g1.png`, `sheets/lib-en-0.png`.
- Ages 4-5 shows "Book 1 of 20": the 15 real stories plus 5 test books ("Sample: The Little Seed", "Sample story 1 (ages 4-5)", "Sample story 1 (ages 6-8)" inside the 4-5 group). Collections shows exactly 45 and no samples, so the two screens disagree. The footnote "Books marked Sample are test books for building the site" is builder talk in front of customers.
- Fix: hide the sample books unless a dev flag is on; make Library and Collections read the same list; remove the footnote.

### 2. SERIOUS, logic/design: the landing and the app are still mixed, and the header eats a third of a phone
- Persona: busy Arab mother; Danish parent; the owner (his 12 Nov complaint "they look like two websites, mixed"). Pages: landing `/xx/` and every app page, 390 px. Screenshots: `s-landing-en-390-00.png`, `s-landing-ar-390-00.png`, `s-landing-da-390-00.png`, `m-en-plans.png`.
- The landing header carries the app's menu (Library, Collections, Settings, Plans) for a visitor who has no account. On every page the chrome above the content is about 280 px of 844 (33%): brand, a two-row menu, a language row, and the grey test-mode strip. In Danish the menu wraps and leaves "Pakker" alone on a second row.
- Language can be switched in three places on one phone screen (header, footer, Settings twice); the footer repeats nine links as a tall list on every page, even inside the reader's DOM.
- Fix: landing header = brand, one language menu, "Sign in", "Start the free trial". App on a phone = a bottom tab bar (Library, Collections, Settings) under the thumb; one language control in Settings and one in the landing header; the test-mode notice as a single quiet line or a small badge; footer collapsed to 3 links plus "More".

### 3. SERIOUS, missing: doors and collections that lead nowhere
- Persona: 5-year-old tapping alone; kindergarten teacher; the owner. Pages: `/xx/app/story/b03/` (Listen, Watch), `/xx/app/story/b03/watch/`, `/xx/app/collections/films/`. Screenshots: `s-story-en-390-01.png`, `s-watch-en-390-00.png`, `sheets/cf-0.png`.
- "All films" is 45 near-identical cards, each with a dashed "Film coming soon" pill: a 12,000-px wall with nothing to watch. The Watch door opens a bare box saying the film "is not made yet" with only a small back arrow. Listen is a dimmed dashed card.
- Fix: while 0 films exist, hide the Films collection and the Watch/Listen doors, or show one calm banner ("Films are being made") and a big button to Read or Do; on the Watch page, offer Read and Do as large pictures. Show the Films collection only once at least one film is real.

### 4. SERIOUS, missing: the 404 page is GitHub's, in English, with no way home
- Persona: grandmother (mistyped link or old bookmark); Hebrew father. URLs: `/ar/nothere/`, `/en/app/nothere/`, `/en/app/story/zzz/`. Screenshots: `m-ar-404.png`, `sheets/inapp404.png`.
- Unknown app URLs also end on the same grey GitHub page, in every language. Direct opening of app URLs depends on a fallback that only partly works on the preview.
- Fix: a branded `404.html` per language (brand, one sentence, "Go to the library" and "Go to the start"), picked by the URL prefix or browser language; Cloudflare serves `__spa-fallback.html` at launch, so keep that for app paths.

### 5. SERIOUS, design/missing (code part): 44 of 45 books show "No cover yet"
- Persona: the owner; skeptical parent. Pages: Library shelf and list, Collections (3 sub-pages). Screenshots: `sheets/lib-en-0.png`, `sheets/cf-0.png`, `lib-list-en-g1.png`.
- The shelf opens on a big dark-green book labelled "No cover yet", and the label is 10.4 px. Only B03 has a picture. This is what he calls cheap and generic.
- Code fix now: show only books that have pictures in the main shelf, with a quiet "More stories on the way (44)" row; if tiles must show, use a typographic cover in the brand, not a labelled placeholder. The real fix (pictures) needs the owner (finding 27).

### 6. MEDIUM, design: the hero shows build status instead of a promise; long empty stretches
- Persona: owner; busy mother. Page: landing, 390 px. Screenshots: `sheets/land-en-0.png`, `sheets/land-ar-0.png`.
- Under the hero buttons a boxed note says what is "Ready today" and "Still being made" (pictures of the other books, films, narrator's voice). That is a progress report, and it pushes the hero picture below the first screen. Between hero and "Friends to meet" there is about 700 px of empty cream with a faded picture. The whole landing is about 10,700 px (nearly 13 phone screens) with the same trial button four times. He asked for a shorter, premium landing.
- Fix: move the status note to a small "What's ready" line near the bottom (or to Help), tighten the vertical rhythm, one trial button per two sections.

### 7. MEDIUM, design: the app screens read as generic forms
- Persona: owner. Pages: `/xx/plans/`, `/xx/app/settings/`, `/xx/app/checkout/`, `/xx/help/`, `/xx/contact/`. Screenshots: `sheets/en-plans-0.png`, `sheets/set2-en-0.png`, `sheets/pay-en.png`, `sheets/misc.png`.
- White boxes with hard 1-px borders, radio buttons for age group and language, three differently styled notice boxes stacked in checkout (orange, grey, grey), dashed borders for everything "not ready". The landing is warm cream with soft surfaces; the app is cold grey and white. It is two moods, not one premium product.
- Fix: carry the landing's cream and soft surfaces into the app; replace radio lists with large picture-or-label tiles; merge checkout's three notices into one line plus a details link; drop dashed borders (use plain muted text).

### 8. MEDIUM, design/missing: the activity page is mostly striped "Placeholder" boxes
- Persona: kindergarten teacher on a classroom screen. Page: `/xx/app/story/b03/do/`. Screenshots: `sheets/do-en-0.png`, `sheets/do-en-d-0.png`, `sheets/do-ar-0.png`.
- Three material tiles and three step pictures are striped boxes saying "Placeholder: this picture is not drawn yet" (marked, so honest, but visually cheap and takes about 60% of the page). The grown-up note is one unbroken paragraph of about 170 words (in en and ar).
- Fix: when a picture is missing, hide the picture and show numbered text steps; show placeholders only in the owner preview. Break the grown-up note into 3 short paragraphs. Real instruction pictures need the owner (finding 31).

### 9. MEDIUM, design/content: the reader repeats itself
- Persona: 5-year-old; grandmother. Page: `/xx/app/story/b03/read/` (13 pages + end). Screenshots: `rd-en-390-00.png`, `rd-en-390-14.png`, `rd-ar-390-14.png`.
- A dashed "Voice coming soon" pill sits above the arrows on all 15 screens. The cover shows the title twice at the top ("The Chalk Sun / The Chalk Sun") and a third time on the washed-out picture. The end page is a bare cream screen with two outlined buttons; "Do" is unclear for a parent and "Close the book" appears as both the X and a link.
- Fix: say "Voice coming soon" once on the cover or in the menu and keep the arrow bar clean; subtitle on the cover = "A StoryTime story"; end page with a picture, "Read again" and "Try the activity".

### 10. MEDIUM, content: Arabic grammar slip in the activity time
- Persona: Arab mother; grandmother. Page: `/ar/app/story/b03/do/`. Screenshot: `sheets/do-ar-0.png`.
- Shows "نحو 10 دقيقة"; the noun after 3 to 10 takes the plural: "نحو 10 دقائق". Source: `src/i18n/ar/stories.ts:129` uses a single form; the plural form `minutes` exists at line 114 but is not used here. Check Hebrew and Danish duration strings the same way.
- Fix: use the plural helper with the number.

### 11. MEDIUM, logic: the grown-up gate is a two-digit multiplication; two Plans pages
- Persona: grandmother; Hebrew father. Pages: `/xx/app/settings/`, `/xx/app/plans/`. Screenshot: `sheets/en-plans-0.png` (public), `sheets/set-en-0.png` (gate).
- "How much is 6 x 16?" is hard on a phone for a tired parent or an older reader, and the only help is "Go back". There are two Plans pages (public and in-app); the in-app one is behind the gate, the public one is not, and both appear in the menu as "Plans".
- Fix: easier gate (a 3-step hold, or "type the word shown"), with the reason in one line; one Plans page with a "Buy" step behind the gate.

### 12. MEDIUM, design/a11y: text too small for weak eyes
- Persona: grandmother with weak eyes. Measured: 10.4 px "No cover yet" on shelf spines; 12 px for the test-mode strip, "Placeholder" badges and many labels (6 to 19 text nodes per page under 13 px).
- Fix: nothing below 14 px for anything a person must read; keep the text-size buttons (they work well in the reader) and add the same to the app header.

### 13. MEDIUM, design: landing friends picker uses flat code figures, SVG gesture icons and a "Run" gesture
- Persona: owner. Page: landing "And more friends" (390 and 1440). Screenshots: `sheets/land-en-0.png` (right panel), `sheets/land-ar-d-1.png`.
- The nine friends show as flat grey silhouettes on a mauve disc, with ten black SVG pose icons. He called the code-built characters "creepy" and "trash" (26 Nov) and the flat code drawing "all shit" (25 Nov), dislikes SVG icons where a picture belongs, and wanted "no running" in the gestures (22-25 Nov). The Sari render above it (picture-like, with Stand / Wave / Run) is good. The standing owner rule is "keep the code figures" for the landing, so this is for him to confirm.
- Fix (if he agrees): remove "Run"; replace silhouettes by the approved cast pictures; swap the icon grid for pictures or text labels.

### 14. MEDIUM, content/logic: checkout and receipt wording
- Persona: skeptical parent; the owner. Pages: `/en/app/checkout/`, `/en/app/checkout/done/`. Screenshots: `sheets/pay-en.png`, `pay-en-5settings-slip.png`.
- "Your pass is active" appears above "it starts on 9 December 2027". The slip shows dates as 09.12.2027 while everything else writes 9 December 2027. The slip says "Test card .. 42" while the page says no card is asked. The rules list says one account holds passes for two age groups, and the demo account holds three. The checkout is test-only and says so, which is fine.
- Fix: "Your pass is booked" when it starts later; one date style per language; "Test payment" instead of a card number; make the demo state respect the two-group rule.

### 15. MEDIUM, missing: the owner area cannot be opened on the preview
- Persona: the owner himself. Page: `/en/app/owner/`. Screenshot: `sheets/misc.png` (third panel).
- The demo account sees "This area is for the site owner. Your account cannot open it." He cannot review his own tools (story editor, prices, messages, refunds) from the link.
- Fix: in the preview build only, make the demo account an owner, with a visible "Preview as owner" switch.

### 16. MEDIUM, technical: reader weight and chrome (to verify on a device)
- Persona: Danish parent on an older phone. Page: `/xx/app/story/b03/read/`.
- The reader page weighs about 2.6 MB (landing 2.0 MB, library 1.6 MB); load took 1.1 to 1.7 s here (a fast machine). Console shows repeated WebGL "GPU stall due to ReadPixels" warnings in the page-curl book. The reader's DOM still contains the full site header, language buttons and footer behind the overlay, so a screen reader may read them first. Rule 8 (rest state without WebGL) was not tested here.
- Fix: hide the site shell (`inert`) while the reader is open; test with WebGL disabled and with 4x CPU slowdown.

### 17. SMALL, content: default profile name "Reader" is English in every language
- Persona: Arab mother; Hebrew father. Pages: Library header and Settings, ar/he/da. Screenshot: `sheets/lib-ar-0.png`, `set2-ar-0.png`.
- "القارئ: Reader", "Reader · עמיד" style mix. Fix: translate the default name per language (or ask for a name at sign-up).

### 18. SMALL, content/design: Danish landing says something different; its menu wraps
- Persona: Danish parent. Page: `/da/`. Screenshot: `sheets/land-da-0.png`.
- Danish headline is "Én historie. Læs, se og leg sammen" ("One story. Read, watch and play together"); the other three say "Read it, watch it, do it together" (no "one story"). One message in all languages was his rule. Fix: align the headline; let the menu use a menu button on narrow phones.

### 19. SMALL, design: three full-width green "pass until ..." bars at the top of the Library
- Persona: busy mother. Screenshot: `sheets/lib-en-0.png`. About 170 px before the first book for a family with three passes. Fix: one line, "3 passes active", with a details link.

### 20. SMALL, logic: Collections "All stories" interleaves ages
- Persona: kindergarten teacher. The list runs 2-3, 4-5, 6-8, 2-3 ... (A04, B02, C01, A01 ...). Fix: group by age, or default to the child's age group.

### 21. SMALL, content: small picture and text details in B03
- Persona: owner; teacher. Screenshots: `rd-en-390-04.png`, `rd-en-390-09.png`, `rd-en-390-11.png`, `rd-en-390-12.png`, `rd-en-390-01.png`.
- Page 4: a red glow around Maya's head reads as a rendering fault. Page 11: the text says the sun stretches "to the lamp post" but no lamp post is in the picture. Pages 9 and 12 split one sentence group into a top block and a bottom block around the picture. The cover is washed out, so the title sits on a faded picture and the hero is not crisp. Maya's hat colour shifts a little between pages 2 and 8.
- Fix: regenerate pages 4 and 11, keep sentences together, make the cover picture full strength with the title on a soft band. (Regeneration needs his Google key, which he has allowed.)

### 22. SMALL, missing: no retry when a language file fails
- Persona: Hebrew father. In the Hebrew run, `he-Br9a-gfW.js` came back 503 once from GitHub Pages. The page still drew (it retried), but there is no visible retry or message path if it fails twice. Fix: a friendly retry card.

### 23. SMALL, content: a story sentence from A04 is in the public landing
- The prerendered landing contains "Sami runs back down. He takes Grandpa's hand. Slow, slow, together." in four languages. Rule 6 says paid story text never ships in public pages; one teaser line is probably acceptable, but it is the owner's call (the B03 text is not in the public pages: checked).

### 24. SMALL, design: landing 3D hero "Say hello to Sari" has no stated rest state
- Persona: 5-year-old; grandmother on an old phone. The drag-to-turn figure and gesture buttons need a still picture fallback when WebGL is off or motion is reduced (rule 8). Not tested here; add a test.

---

# B. Needs the owner, money, or a real device

### 25. SERIOUS, missing: no recorded voice
- 0 of 45 stories have narration. Listen is a "coming soon" card in every language. Needs: paid ElevenLabs plan and his yes (V8); full vowel marks are already in the speech copy.

### 26. SERIOUS, missing: no films
- 0 of 45. Watch and the Films collection are dead ends until real films exist. Needs: Google billing for Veo and a monthly limit with his yes (F14).

### 27. SERIOUS, missing: 44 of 45 books have no pictures
- Needs: pictures via Nano Banana with the cast sheets; the consistency problems he named (balcony, house, hat) must be solved first. B03 shows it can look good, so a batch plan and cost are needed before he says go.

### 28. MEDIUM, missing: no prices anywhere
- Persona: skeptical parent comparing prices. Landing, plans and checkout say "Price not set yet" (marked Placeholder). A parent cannot compare or decide. Needs: real prices and the seller's business details.

### 29. MEDIUM, content: seller details, lawyer review and native readers are still open
- "Business name, ID number and address: to be added before sales open" appears in footer, plans and receipt. Legal pages are drafts without a lawyer. No native Arabic, Hebrew or Danish reader has checked the text (Arabic "highly sensitive work", his words).

### 30. MEDIUM, technical: no real iPhone or Safari test
- Needs: him opening the link on his iPhone for 5 minutes, or a WebKit-capable test machine. Safari is the main target (rule 7).

### 31. MEDIUM, missing: activity instruction pictures
- Needs: a style choice from him (L6) and picture generation (finding 8 hides placeholders meanwhile).

### 32. SMALL, content: confirm that the landing hero picture is his original
- The hero shows a stack of books on a mountain with butterflies, which looks like the picture he asked for on 12 Nov. Ask him to confirm it is the original and not the modified one he rejected.

---

# Personas: who found what (quick map)
- Busy Arab mother, iPhone: 2, 5, 10, 12, 17, 19; loved the Arabic book pages.
- Hebrew-speaking father: 2, 4, 11, 17, 22 (Hebrew screens measured, landing viewed).
- Kindergarten teacher on a classroom screen: 3, 8, 20; the desktop landing and library read well.
- Arabic grandmother, weak eyes: 4, 9, 10, 11, 12.
- Danish parent: 2, 16, 18 (and 28).
- 5-year-old tapping alone: 3, 9, 13, 24 (the three dead-end doors would end the visit; the Read door is the only fully working one).
- Skeptical parent comparing prices: 1, 14, 28, 29.
- The owner: 1, 2, 5, 6, 7, 13, 15, 21 and 27.

# His named instructions: status after this walk
Code can fix now:
- Landing and app must look different, shelf inside the app, shorter premium landing (L3, L4): partly; shelf is in the app, but menus are mixed (finding 2) and the landing is long (6).
- Nothing hidden, no dead ends (W13): not met (3, 4).
- Never silent: loading, empty and error states (design bar): partly (22, 4).
- Arabic: no bold, Western digits (AR4, 12 Nov Arabic font): met (400/500/600 only).
- All languages the same (AR10): content equal; Danish headline differs (18).
- Test checkout with a receipt (U8): met, and handsome; HANDOFF line 118 is out of date.
- Parents' gate and easy for parents (W13): the gate is too hard (11).
- Reduced-motion / no-WebGL rest state (rule 8): not verified (16, 24).
Need him or money:
- Consistent pictures at the approved quality (P2, P3): B03 is good, 44 books have none (27).
- ElevenLabs voice (V1 to V8): none (25).
- Films with emotion and voices (F4): none (26).
- Activity pictures (P13): none (31).
- Real prices, seller details, lawyer (W5, B3): open (28, 29).
- Real iPhone and Safari (W14): never done (30).
- Original hero picture, old 3D Sari, author's paintings (P11, P12): hero looks present (32); the other two are not on the site.
- Impeccable, Emil Kowalski, MotionSites, Lightswind, bencho (L7 to L9): no trace in the app screens.

---

# Fixes (9 Dec 2026, same day)

Findings 1 to 24, the ones fixable in code. Checks and the live walk are named under the table; screenshots of the live preview in `qa/out/panel-fix/`.

| # | Finding | Status | What changed |
|---|---|---|---|
| 1 | Sample books among the real stories | Fixed | The test stories exist only in the tests' builds and the dev server (`__SAMPLE_STORIES__`, `vite.config.ts`): off in the preview (`DEMO_ACCOUNT=1`) and at launch. Library and Collections read the same 45 stories, 15 per age group, so "Book N of 15". The "test books for building the site" note is gone. `tests/samples-flag.test.ts`. |
| 2 | Landing and app mixed; header a third of a phone | Fixed | Two headers. Public pages: one slim row (name, one language menu, "Sign in", "Free trial", or "My library" once signed in), no app menu. App: name and its own menu; on a phone the menu is a bar under the thumb. One language control per screen (the header's menu on public pages, Settings in the app). Test-mode notice one quiet line. Footer: Cancel a purchase, Help, Contact, then "More". App header at 390 px about 86 px (was about 280); landing header about 86 px. The Danish menu no longer wraps (no menu row). |
| 3 | Doors and collections that lead nowhere | Fixed | A storybook page shows Read and Do as big doors and one warm "On the way" card for the voice and the film (named, with their pictures, one sentence). The Watch page without a film offers Read and Do as big pictures. "All films" is one calm card while no film exists, with buttons to the stories and activities. Once films exist, the list holds only the films that are made, and one quiet line says the others are on the way (never a wall of "coming soon" cards). |
| 4 | GitHub's English 404 | Fixed | In-site not-found page in the page's language with "My library", "Go to the home page" and Help; unknown app addresses and unknown story ids show it inside the app. On the preview, a tiny root `404.html` (written by `preview.mjs`, the only file outside `next/` it may touch, and only while it is ours) sends unknown `next/` addresses to `next/404.html`, which reopens the app at that address. |
| 5 | "No cover yet" tiles, 10 px label | Fixed (code part) | A designed cover: warm ground in a cast colour, a large soft emblem, the title in the site's type at 14 px or more where the board is big enough; small boards show the emblem and the title beside them. B03 uses its picture. Real covers still need pictures (finding 27). |
| 6 | Status box in the hero; empty stretches | Fixed | The "Ready today / Still being made" line moved to a quiet line under the last button of the page; the hero picture shows on the first phone screen. The phone's walk into the hero picture is shorter (130 to 112 svh). |
| 7 | App pages read as generic forms | Fixed | One warm palette for the whole site (the landing's colours as the global tokens), pill buttons, cards lifted by a soft shadow instead of 1 px borders, one notice style (a soft tinted card), choices as tappable cards (still real radio buttons), checkout's three notes merged into one, no dashed borders. |
| 8 | Activity page of striped placeholders | Fixed | Missing pictures are not shown; one gentle line says they are being drawn; the things needed are a calm list of words; steps are large numbered lines. "For the grown-up" shows the first two sentences and the rest behind "Read more" (prints in full). |
| 9 | Reader repeats itself | Fixed | "Voice coming soon" once, on the cover; the arrow bar is clean. The title appears once, on the cover (the top bar keeps it for screen readers only). Cover picture at full strength with the title on a soft band. End page: the last picture in a round frame, "The end", one warm line, "Read again", and a door "Try the activity together"; the duplicate "Close the book" link is gone (the X stays). |
| 10 | "نحو 10 دقيقة" | Fixed | A plural helper (`src/i18n/plural.ts`, the platform's plural rules): 3 to 10 take the plural, 11 and up the singular, 1 and 2 their own forms, in all four languages. Used for the activity time and the new "3 passes active". Other Arabic numbers with nouns were read: fixed strings were already correct. `tests/plural.test.ts`. |
| 11 | Two-digit multiplication gate; two Plans pages | Fixed | The grown-up check asks "Type the year you were born" (an age of 18 to 110 passes; nothing is stored but the moment), on Settings and before buying, the same everywhere; digits typed on an Arabic or Persian keyboard count too. One Plans page: the in-app address leads to it, keeping `?group=`. `tests/gate.test.ts`. |
| 12 | Text too small | Fixed | Body text 16 px; labels, badges, the test-mode line, the receipt's small print and the owner's badges 14 px at the smallest. The new browser check measures every visible word on the library page (none under 14 px). |
| 13 | Friends picker and the "Run" gesture | Partly, as asked | "Run" removed from Sari (Stand and Wave remain). The code-built figures stay until the new 3D family replaces them (owner's standing rule); recorded in HANDOFF. |
| 14 | Checkout and receipt wording | Fixed | A pass that starts later says "Your pass is booked". The slip writes dates like every page, in its language ("9 December 2027", "9 ديسمبر 2027"). "Test payment" instead of a card number. The age-group sentence now matches the build ("a pass for each age group"; no limit exists) and the demo account is labelled "Demo account: every age group is open". |
| 15 | Owner area closed on the preview | Fixed | On the preview only, the demo account opens the owner's area read only, with a note at the top; every change is refused by the data layer. Never in a launch build: the launch-build scan now also looks for the demo account's id and the refusal code. `tests/demo-owner.test.ts`. |
| 16 | Reader chrome behind the overlay | Fixed (code part) | The site header, footer and menu bar are `inert` while a book is open. Weight and a real older phone still need a device check (finding 30). |
| 17 | Default name "Reader" in every language | Fixed | The default profile name shows in the language being read ("ملف القراءة", "פרופיל קריאה", "Læser"). |
| 18 | Danish headline differs | Fixed | "Læs den, se den, leg den sammen", the same message as the others; the menu wrap is gone with the new header. |
| 19 | Three green pass bars | Fixed | One line, "3 passes active · until …" with "Details" (Settings); one pass shows its own line. |
| 20 | Collections interleave ages | Fixed | "All stories" is grouped by age, youngest first. |
| 21 | Picture details in B03 | Not fixed | Needs new pictures (pages 4 and 11, cover); no picture calls were allowed in this job. The cover now shows its picture at full strength (finding 9). |
| 22 | No retry when a language file fails | Fixed | The language file is asked for up to three times; if it still fails, a calm card in the page's language says so with "Try again". |
| 23 | A04 line in the public landing | Not changed | The owner's call (one teaser line, rule 6). Left as it is; listed for him. |
| 24 | Sari hero rest state not stated | Fixed | Two new browser tests: without WebGL his still picture shows, described, with no buttons; with reduced motion he stands still and no animation runs on the page. |

## Checks (9 Dec, evening; a clean copy of commit 8a8b3be, without the 3D helper's unfinished files)
- Typecheck clean; 596 unit tests passed (52 files).
- Full browser suite on a private build: 329 passed, 29 skipped (WebKit is not installed), 4 failed (the owner's
  messages test clicked a choice card's text; the test now ticks the card by its label). Re-run of the owner, stage 4C,
  panel, accessibility and classroom files after that fix: 110 passed, 0 failed. The two older Arabic classroom
  failures (B02 type size, film height) pass.
- Published to the preview (gh-pages 1fa80e7) and walked live at 390 px in English and Arabic with
  `scripts/qa/panel-walk.mjs`: 26 screens per language in `qa/out/panel-fix/` (`NN-name-<lang>-390.png`, contact sheets
  `sheet-<lang>-N.jpg`), every one looked at. Measured on each: header 85 to 90 px, no sideways scroll, right language
  and direction, no text under 14 px except the receipt's row of decorative stars, no page errors. The library lists
  15 books per age group and no "Sample" book.
- Not checked: Hebrew and Danish by eye on the live site (measured by the test suite only); a real iPhone (finding 30).
