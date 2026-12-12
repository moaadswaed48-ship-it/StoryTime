# Launch readiness, 12 Dec 2026 (launch build, search, security, speed, accessibility)

**In short:** the launch build works again and is checked by the test suite on every run. A launch build has no story
text, story pictures, recordings, films, test backend, demo account, test hooks or reachable test payment page; every
page has a content policy and the Cloudflare host files give security headers, the app's addresses and real 404s.
Search tags are complete and true in four languages. Axe finds nothing on the public pages. Lighthouse is 90 or more
on English landing, plans and the English privacy page, but **the Arabic landing (88) and the Arabic privacy page (85)
are under 90**, both because of the brand fonts added today (details in section 5). The site still cannot sell: the
owner must connect a payment company, record the seller's details and set prices, and a lawyer must fill the legal
pages' marked gaps.

Checked in Chromium only, on private copies of the build (never the shared `build/` folder), served locally. Nothing was
published. Commits: 162cde9, 149970e (and merges with the brand helper's work up to abf9c5f).

## 1. The launch build failure (fixed)
- **What failed:** `BASE_PATH=/ … BUILD_DIR=<a folder outside the project> npm run build` stopped at the pre-render step
  with "Internal Server Error" for `/`.
- **Cause:** the pre-render step runs the server half of the build from `BUILD_DIR/server/index.js`, which imports React,
  React Router, three.js and other packages by name. Node finds packages only in a `node_modules` folder next to or
  above that file. Inside the project that is the project's own folder; in a temp folder there is none, so every page
  render threw and React Router answered 500. The launch scripts and Lighthouse notes build into private folders
  outside the project, so the launch build broke there and nowhere else. (The old launch scan hid it by making the link
  itself before building.)
- **Fix:** `scripts/build-dir.ts` `linkPackagesFor()`, called from `react-router.config.ts`: if React cannot be found
  from `BUILD_DIR`, a link to the project's `node_modules` is put inside `BUILD_DIR` (beside `client/`, never inside
  what is published), with a plain error if that is impossible.
- **Guard against it coming back:** `e2e/launch-build.spec.ts` builds the launch build in a fresh temp folder with no
  `node_modules` near it and fails if "Internal Server Error" appears or the build fails; `tests/launch-host.test.ts`
  checks the link logic.

## 2. What a launch build contains (scans, `e2e/launch-build.spec.ts`, 16 checks, all pass)
| Check | Result |
|---|---|
| Story text (every line of 20+ characters from every story and the author's story) in any built file | none (over 1,000 lines looked for) |
| Story pictures, recordings, films (compared by their bytes) | none |
| Test backend keys, demo account address and password, demo owner, reader / film / 3D-family test hooks, lab pages | none (the 3D family's `window.__family` hook was in the launch build; now left out, `src/family3d/FamilyStage.tsx`) |
| Test payment page | its screen is not in the build; `/…/app/test-pay/` sends a signed-out visitor to sign in and shows the not-found page to a signed-in one (`src/routes/app/test-pay.tsx`) |
| Unmarked placeholders in the words of every public page (lorem, TODO, TBD, `[[ ]]`, `{name}`, undefined, NaN, example addresses) | none; every gap is shown as a marked "To be filled in" box or a "Placeholder" tag |
| node_modules link or server files inside the published folder | none |

**Refusals:**
- A launch build with no real address (`SITE_ORIGIN` unset or the GitHub Pages placeholder) and no `NOINDEX=1` is refused
  before anything is built, with: "Launch build refused: set SITE_ORIGIN to the real address (for example
  https://storytime.co.il), or NOINDEX=1 for a hidden preview." Tested both ways.
- **Seller and prices are refused at the moment of payment, by design, not at build time:** they live in the database
  (the owner sets them in the owner's area), so a build cannot know them. The database refuses an order through a real
  payment company while the seller's name and number are missing (`seller_not_set`) or the pass has no price
  (`price_not_set`), and refuses test payments in production (`test_payments_off`, off unless switched on). Tested in
  `tests/db/review-26nov.test.ts`, `tests/db/owner-part2.test.ts`, `tests/db/review-fixes.test.ts` (all pass).
  The family sees plain words: "Buying is not open yet: the seller's business details have not been added. Nothing was
  charged." and "This pass cannot be bought yet: its price has not been set. Nothing was charged." **New today:** the
  test-payments-off and no-payment-company refusals showed "Something went wrong on our side"; they now say "Buying is
  not open yet: the payment company is not connected. Nothing was charged." in all four languages.
- The plans page shows "Price not set yet" with a Placeholder tag and the footer says "Business details: to be added
  before sales open" until then.

## 3. Search and sharing (launch build, base `/`, address `https://storytime.example`)
- robots.txt allows the public pages, keeps `/<lang>/app/` and `/<lang>/auth/` out, names the sitemap. Pass.
- sitemap.xml lists exactly the 56 public pages (14 per language) with reciprocal hreflang. Pass.
- Every page: `<html lang dir>` right, exactly one canonical (its own address), the five hreflang links (ar, he, en, da,
  x-default to the language picker), no noindex, a share-preview address, title and description. Pass.
- **Every page now has its own title and description.** Sign-in reused the sign-up description in all four languages;
  it now has its own (`signInMeta`).
- Structured data: a plain WebSite on the four home pages only, no price, rating or review (`e2e/launch.spec.ts`). True.
- 404: an unknown public address answers **status 404** with the not-found page in the visitor's language; the app's
  addresses answer 200 with the app (checked on the Cloudflare layout, section 4).

## 4. Security headers and the launch host (Cloudflare)
- **Content policy in every page** (`scripts/security.ts`, written by `scripts/postbuild.mjs`): only the site's own
  files; each page's own inline start-up scripts by hash (no general inline scripts, no eval); WebAssembly allowed for
  the 3D models' built-in mesh decoder; pictures, recordings and connections only to the site and, at launch, its
  Supabase address; no frames, no plugins, forms only to the site; plain-http requests upgraded. It is a `<meta>` tag per
  page because each page's start-up scripts differ and one header with every page's hashes is over Cloudflare's limit.
- **`_headers`** (launch layout only): frame-ancestors none, X-Frame-Options DENY, nosniff, strict-origin referrer,
  camera / microphone / location / payment off, same-origin opener, HSTS one year (no includeSubDomains: the owner's
  other subdomains are not ours to decide); one-year immutable caching for `assets/`.
- **`_redirects`**: `/<lang>/app/*` and `/<lang>/auth/*` get the app with 200; there is no catch-all, so unknown
  addresses get `404.html` with status 404.
- `scripts/qa/serve-cloudflare.mjs` serves a build the way Cloudflare Pages does (these two files, folder slash
  redirects, 404.html, brotli/gzip) for the checks. Checked: headers on pages, app, 404 and assets; `/_headers` hidden.
- **Network log at visit time** (phone size, scrolled to the end so lazy parts such as the 3D family load):
  `/en/`, `/ar/`, `/he/plans/`, `/en/legal/privacy/`, `/da/sign-in/`, `/en/no-such-page/`, `/en/app/test-pay/`.
  Every request goes to the site itself (plus `blob:` for the 3D textures), except one call to the site's own backend
  for the public prices on home and plans. **No third party, no plain http, no content-policy violation.** The 3D family
  loads and draws in 3D under the policy. Logs: `qa/out/launch-12dec/network-*.json`.
- Not checked: the real Cloudflare (no account; needs the owner), real Supabase answers (a stand-in address was used).

## 5. Speed (Lighthouse 13.6, mobile profile, median of 3, served compressed like a real host)
Build from 149970e (pictures no longer inlined), launch mode, served by `serve-cloudflare.mjs` with brotli.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| en/ (landing) | **92** | 100 | 96 | 100 | 3.4 s | 0.002 |
| ar/ (landing) | **88** | 100 | 96 | 100 | 4.0 s | 0.006 |
| en/plans | 100 | 100 | 96 | 100 | 0.9 s | 0.004 |
| ar/plans | 100 | 100 | 96 | 100 | 0.9 s | 0.015 |
| en/legal/privacy | **90** | 100 | 100 | 100 | 0.9 s | 0.204 |
| ar/legal/privacy | **85** | 100 | 100 | 100 | 0.9 s | 0.296 |

- Best practices 96 only because the stand-in backend address does not answer (a console error); with real Supabase it
  goes away.
- **Fixed (cheap):** pictures under 4 KB were written into the pages as text (seven face pictures on the landing, 27 KB
  more HTML before the first paint). `vite.config.ts` now keeps pictures as files (lazy-loaded). English landing went
  from 88 to 92 (single runs 91 to 95).
- **Left, cause measured:** the brand fonts added today (Literata in three weights, Noto Serif Hebrew) cost the landing
  about 5 to 9 points (same page before them: 91 to 97). The Arabic landing loads about 230 KB of fonts before its
  first paint: Naskh in three weights plus Literata in three weights for the Latin word "StoryTime". The legal pages'
  layout shift (0.2 to 0.3) is the contents box re-flowing when Literata 400 and 500 replace the fallback font.
  Not changed here because the brand helper is changing the fonts right now. Cheap options for them: a metric-matched
  fallback face (`size-adjust` / `ascent-override` on a local serif) to remove the shift; fewer weights (400 and 600
  only); not loading Literata on Arabic and Hebrew pages; `font-display: optional` for body text.
- Lighthouse JSON: `qa/out/launch-12dec/lighthouse-{en,ar}.json`.

## 6. Accessibility (axe, launch build)
`e2e/a11y.spec.ts`, the public parts (every public page type and the not-found page, axe with WCAG 2.2 A/AA and best
practice plus the 44 px touch-target check; keyboard walks with skip link and visible focus), run against the launch
build on the Cloudflare layout, four languages, 390 and 1440 px: **16 of 16 passed, zero violations.** The signed-in
screens need the test backend, so they ran in the full suite on the test build (see HANDOFF).

## 7. What is left
**Code (a helper can do it):**
1. Arabic landing and both legal pages under 90 (brand fonts, section 5).
2. The checkout still uses the test payment provider; when the owner picks a payment company, add its provider and
   its return page, then repeat the launch scan.
3. Run the launch checks once on the real Cloudflare deploy (headers, 404s, compression) and on real Supabase (the
   content policy must allow its exact address; it is taken from `VITE_SUPABASE_URL` at build time).
4. iPhone Safari and VoiceOver not tested (no WebKit here).
5. The nine 3D family models must be replaced before any Danish or EU launch (licence, `docs/SKILLS.md`).

**Owner only:**
1. The domain and the Cloudflare account (then `SITE_ORIGIN` and the deploy).
2. The Supabase project for StoryTime (not the other product's) and its keys.
3. A payment company, the seller's business name, number and address, the prices.
4. A lawyer for the legal pages' marked gaps (business details, tax status, limits of responsibility, courts) and an
   accountant for the tax status.
5. Commercial-use terms of the AI pictures and films (CLAUDE.md rule 1) before launch.
