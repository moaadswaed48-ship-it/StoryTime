/**
 * The shared login of the hidden preview (https://moaadswaed48-ship-it.github.io/StoryTime/next/), which opens already
 * signed in to it, so the owner and the author's family can read every book on their phones at once. Used only behind `__DEMO_ACCOUNT__`,
 * which is on for the preview build alone (scripts/deploy/preview.mjs) and off for launch builds and the tests' own
 * builds; a launch build is scanned for this address (e2e/stage4b1.spec.ts). The account itself is seeded by the
 * test-mode backend (src/data/local/demo.ts), so it lives only in each visitor's browser.
 */
export const DEMO_EMAIL = 'demo@storytime.test'
export const DEMO_PASSWORD = 'storytime2026'
