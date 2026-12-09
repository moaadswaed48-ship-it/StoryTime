/** Set by vite.config.ts `define` from site.config.ts. */
declare const __SITE_ORIGIN__: string
declare const __NOINDEX__: boolean
/** False in a launch build (Supabase configured): the test-mode backend and the story files are left out (vite.config.ts). */
declare const __TEST_BACKEND__: boolean
/** False in a launch build: test-only hooks in the page (the reader's `window.__reader`) are left out (vite.config.ts). */
declare const __TEST_HOOKS__: boolean
/** The preview's shared demo login (src/data/demo-login.ts): on only for scripts/deploy/preview.mjs. */
declare const __DEMO_ACCOUNT__: boolean
/** The test stories ("Sample …"): on in the tests' builds and the dev server, off in the preview and at launch (vite.config.ts). */
declare const __SAMPLE_STORIES__: boolean
