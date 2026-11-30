# Site review, 30 Nov 2026 (fresh reviewer)

Scope: the site changes in `git log 84cbe38..HEAD -- src e2e tests` (studio3d skipped): checkout with no price,
Hebrew and Danish accessibility audits, the reader's turn queue, classroom and film fixes.
Built into the scratchpad (`BUILD_DIR`, base `/`, local test data) and tried in Chromium at 390 x 844, 844 x 390,
1440 x 900, curl book and flat book (reduced motion), English and Arabic, tap, keys, buttons and swipe.

**Bottom line:** no way found for a real sale without a price or seller details. `create_order()` in SQL refuses both
(`price_not_set`, `seller_not_set`) for any provider other than `test`, and the only provider in the build is the
test one. The turn queue works: fast taps, keys and buttons back and forth all landed where expected, in both
directions and both book types, with no console errors. The worst problem found is older than 30 Nov: **turning the
phone sideways jumps the child to a different page.**

Severity: BROKEN (does not work), UNSAFE (money, data, safety), UNTRUE (the words are false), CONFUSING (works but
misleads), WEAK (small or cosmetic).

## Findings, most severe first

### 1. BROKEN (older than 30 Nov, in code the 30 Nov change edited): turning the phone moves the child to another page
- Where: `src/features/reader/Reader.tsx:304`, `const at = ... positionOfPage(pagesAt(posRef.current)[0] ?? 0)`.
  `posRef.current` still counts in the old layout's units (one page per position), but `pagesAt` and
  `positionOfPage` already use the new layout (two pages per position, an open book), so the position number is
  carried over unchanged instead of being converted.
- Reproduce: phone 390 x 844, open `en/app/story/b02/read?page=3` (shows "Page 3 of 14"), turn the phone so the
  screen is 844 x 390. The open book shows "Page 6 of 14" (pages 6 and 7). Turning back to portrait shows page 3
  again. The same happens in the curl book and the flat book. Screenshots: `shots/rot-false-1.png` and
  `shots/rot-false-2.png`.
- Who hits it: a parent or child who tilts the phone or iPad while reading. The book skips ahead or back by several
  pages. Going from the open book to one page moves the reader backwards (spread 3 shows page 3 instead of page 6).
- Git blame: the line dates from commit 0a6530d. The 30 Nov commit added `e.finish()` just above it, with a comment
  saying the book is "laid out again where it was heading". It is not.

### 2. CONFUSING (older than 30 Nov): on a phone held sideways, half of a page's words are hidden in a small scrolling box
- Where: `src/features/reader/PageView.tsx:64` (`overflowY: 'auto'` when the layout overflows).
- Reproduce: 844 x 390, `en/app/story/b02/read?page=6`. Page 6 shows the text up to "...and the room was very". The
  rest ("loud. Boom went the drum. ... Nobody heard her.") is inside a 210 px box that scrolls, with nothing on
  screen saying there is more. The box's content is 408 px tall and only 210 px shows. Screenshot:
  `shots/clip-flat-p6.png`.
- Who hits it: a parent reading aloud from a phone held sideways stops in the middle of a sentence.

### 3. CONFUSING (new on 30 Nov): after a swipe, the Back button stays switched off while the page falls
- Where: `Reader.tsx:236`. `setAim` is called only for button, key and tap turns. A finger turn that is let go is
  not tracked, so `canBack` at `Reader.tsx:465` still reads the old page.
- Reproduce: 390 px, title page, swipe forward. Straight after letting go, the page is still falling, the book still
  reports the title page, and the Back button is disabled. It switches on only after the page lands (about half a
  second). A tap on Back in that time does nothing. The arrow keys work, because they go through `heading()`.
- This goes against the change's own promise ("a child who presses Forward on the title page can press Back at
  once"). It holds for buttons, but not after a swipe, which is the way a child turns.

### 4. UNTRUE (test checkout only, new on 30 Nov): "it cannot be bought right now" shown above a Continue button that works
- Where: `src/routes/app/checkout.tsx:124` (`priceRemovedLead`) together with line 135 (the test note is hidden while
  `priceChanged` is set). The button stays switched on, because the test provider is allowed to sell without a price.
- Reproduce (all four languages, test checkout): open checkout with a price, have the owner remove the price, tick
  the terms, press Continue. The warning says "The price of this pass was removed ... so it cannot be bought right
  now. Nothing was charged". Press Continue again and the test payment page opens with a new order. Screenshot:
  `shots/co-he-test-removed.png`.
- Who sees it: the owner and testers today, not families, because only the test checkout exists. Fix the wording:
  in test mode, show `noPriceTestNote` instead.

### 5. CONFUSING (new on 30 Nov): the reason why Continue is switched off comes after the terms tick box
- Where: `checkout.tsx:116` (the tick box) comes before `checkout.tsx:129` (the no-price notice).
- Reproduce: stand-in real provider, no price, 390 px. A parent reads the summary, ticks "I agree to the Terms",
  then finds the reason underneath, next to a grey button. Screenshot: `shots/co-ar-real-noprice.png`. Showing the
  notice right after the summary, before asking for agreement, would be clearer.

### 6. CONFUSING (new on 30 Nov): "look at the other passes" when no pass has a price
- Where: `noPriceLead` in `src/i18n/{en,ar,he,da}/commerce.ts:50`, and the "See the passes" button in the same
  notice.
- Today no pass has a price, so the button leads to the same unpriced passes and back to this notice. The sentence
  is true only once some passes have prices. Suggestion: "Please come back later", and offer the other passes only
  when at least one of them has a price.

### 7. WEAK (code reading, not reproduced): Listen pressed while a turn is still moving counts from the page being left
- Where: `Reader.tsx:190`. `play()` uses `posRef.current`, not `engine.heading()`. If a page turn is still moving
  and Listen is pressed, the reading starts from the page being left (or turns one page too far from the title
  page). This could not be tried: the built story has no recording, so Listen is switched off in the build.

### 8. WEAK (older than 30 Nov): a test-only hook ships in the launch build
- Where: `Reader.tsx:288`, `window.__reader = e`. It is in the built `read-*.js` chunk. It lets anyone call
  `jump()` and `hold()` from the browser console. That does no harm (it cannot unlock pages beyond `limit`), but it
  is test code in the public bundle. The new e2e tests depend on it more than before (`hold`, `jump`). Suggestion:
  set it only when `import.meta.env.DEV` is true or a test flag is set.

### 9. WEAK (older than 30 Nov): in the flat book (reduced motion), tapping the side of a page does nothing
- Where: `Reader.tsx:360`. The flat book listens for swipes only. In the curl book, a tap on either half of the page
  turns it. A child on a device with reduced motion switched on who taps the page edge gets no response. The
  buttons and swipes still work.

## Checked and found sound
- Real sale without a price or seller details: none found. The SQL `create_order` (migration
  `20261126120000_review_26nov_fixes.sql`) refuses `price_not_set` and `seller_not_set` for any provider other than
  `test`, and test payments are off by default (`allow_test_payments default false`). `priceBlocksOrder` matches the
  SQL rule, and its unit test reads the newest migration.
- With the stand-in real provider and no price (en, ar, he, da at 390 px), Continue is switched off, the reason is
  shown, and `aria-describedby` points to it. axe (WCAG 2.0 to 2.2 A and AA) found no violations on that page in
  Hebrew and Danish at 390 and 1440 px, with `dir`/`lang` correct.
- `e2e/stand-in-provider.ts` is not in the built site. It only rewrites the test provider chunk inside the test
  browser, and fails loudly if the built code changes.
- Turn queue, 6 runs (phone en/ar curl with touch, desktop en/ar curl, phone ar flat, desktop en flat): 5 fast
  Forward presses went 1-2-3-4-5, and 5 fast Back presses came back to 0. Keys forward, forward, forward, back,
  forward, back, back ended on 1. 4 fast taps on the curl page went 4 pages. No console errors.
- Unit tests `tests/checkout-no-price.test.ts`, `tests/recheck-27nov.test.ts` and `tests/db/recheck-27nov.test.ts`:
  22 passed. `tsc --noEmit` is clean.
- New words in four languages: present, not copied from English, and gender-neutral for parents. The Arabic is
  Modern Standard Arabic.

## Not checked
- Safari or WebKit on iPhone (this container has Chromium only). A real slow device. A real touch-screen rotation:
  the rotation was simulated by resizing the viewport.
- What happens when the price is removed during checkout with a real provider. The local test data refuses any
  provider other than `test` before checking the price, so the stand-in cannot reach that path.
- Read-aloud and auto-turn together with the queue (the built story has no recording).
- The full e2e suite. The Hebrew and Danish a11y spec as written: only the checkout page was audited by hand.
- The classroom film layout (`film.css`) and the classroom locked-story screens, beyond reading the diff.

## Fixes (Builder, 30 Nov 2026)

Each fix has a browser test that failed on a build of the unchanged code and passes on the fixed build (details and
counts in `docs/HANDOFF.md`, "Fixes from the 30 Nov review"). Screenshots: `qa/out/fix30/`.

| # | Finding | Fixed how | Test that proves it (failed before, passes after) |
|---|---------|-----------|----------------------------------------------------|
| 1 | Turning the device moves the child to another page | `Reader.tsx`: the position is converted between layouts (first page shown, then the position showing it in the new layout); a turn in the air lands first and its auto-flip landing is reported after the conversion; a pending flat-book landing is cancelled. Comment corrected. | `e2e/review-30nov.spec.ts` "1. turning the device…" (en, ar; curl and flat; one page to open book and back, open book at pages 10-11, phone sideways, mid-turn) |
| 2 | Sideways phone: half a page hidden in a scrolling box | `layout.ts`: no open book below a 420 px book area; one page fills it. `zone.ts`: on a page wider than tall the top/bottom margin and the natural type size follow the short side (upright and square pages unchanged; the minimum sizes unchanged). Where a chosen larger text still cannot fit, `PageView.tsx` shows a fade and a visible "More" button (four languages) until the last line is in view. | `e2e/review-30nov.spec.ts` "2. a phone held sideways…" (every page of b02, en and ar, at 844 x 390, 667 x 375, 932 x 430, flat and curl) and "2. … a visible 'more' button"; `tests/zone.test.ts` (every story, every language, 844 and 932 sideways) and `tests/layout.test.ts` |
| 3 | Back off right after a swipe | `Reader.tsx`: a released drag sets the turn's aim like a button turn | "3. Back works at once after a swipe…" (phone and desktop, en and ar) |
| 4 | Test checkout says "cannot be bought" above a working Continue | `checkout.tsx`: in the test checkout a removed price shows the new `priceRemovedTestLead` (test checkout, a real company will refuse); the real-company line is kept for a real company | `e2e/recheck-27nov.spec.ts` N4 (now also presses Continue and reaches the test payment page) |
| 5 | Reason after the terms tick box | `checkout.tsx`: the no-price notice (and the test-mode note) come right after the summary | `e2e/checkout-no-price.spec.ts`: notice ends above the tick box (all three no-price tests, four languages, both sizes) |
| 6 | "Look at the other passes" when no pass has a price | `checkout.tsx` + new `noPriceNoneLead`: with no pass priced, "prices are not set yet, come back later" and a "Go to the library" button; with another pass priced, the old words and "See passes" | `e2e/checkout-no-price.spec.ts` (no prices at all; and a new test with another pass priced) |
| 7 | Listen during a turn reads the page being left | `Reader.tsx` `play()`: counts from `engine.heading()` | "7. Listen pressed during a turn…" on the 4-5 sample's test recordings (before: one page too far on a phone; the wrong page on an open book) |
| 8 | `window.__reader` in the launch build | New build flag `__TEST_HOOKS__` (vite.config.ts, false in a launch build, like `__TEST_BACKEND__`) | `e2e/stage4b1.spec.ts`: the launch build has no `__reader` in any file; the served test build does |
| 9 | Flat book ignores a tap on the side | `Reader.tsx`: a tap (under 12 px of movement) on the forward or back half turns the page, mirrored in Arabic and Hebrew; taps on the words or buttons do not | "9. flat book: a tap…" (phone with touch, desktop with mouse, en and ar) |
