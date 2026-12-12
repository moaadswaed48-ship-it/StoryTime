// Draws the brand's files from the one mark in src/ui/brand-mark.ts: the favicon (SVG and PNG), the home-screen
// icons, one web manifest per language and one share picture (1200 × 630) per language.
//
//   flock /tmp/claude-0/heavy.lock node scripts/brand/build-icons.mjs
//
// Everything is written to public/brand/ and committed; the site's build only copies it. Run again after the mark,
// the palette, the landing words or the family picture change. Uses the Chromium that Playwright already installs
// (no other tool, no network): each picture is an HTML page with the site's own fonts, photographed.
// The share picture uses only pictures already in the repository (src/features/landing/assets/family.webp).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { BRAND_INK, BRAND_PAPER, BRAND_SUN, symbolMarkup, SYMBOL_VIEWBOX, WORDMARK_PATH, WORDMARK_VIEWBOX } from '../../src/ui/brand-mark.ts'

const root = resolve(import.meta.dirname, '../..')
const out = resolve(root, 'public/brand')
mkdirSync(out, { recursive: true })
const LANGS = ['ar', 'he', 'en', 'da']
const RTL = { ar: true, he: true }
const file = (p) => pathToFileURL(resolve(root, p)).href
const dataUri = (p, type) => `data:${type};base64,${readFileSync(resolve(root, p)).toString('base64')}`

// ---- the favicon: the symbol alone, the spine cut clean through (transparent), light on a dark tab bar ----------
const cut = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${SYMBOL_VIEWBOX}"><style>.b{fill:${BRAND_INK}}@media (prefers-color-scheme:dark){.b{fill:${BRAND_PAPER}}}</style><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/><path d="M32 36.8v20" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round"/></mask></defs><circle cx="32" cy="26" r="16" fill="${BRAND_SUN}"/><path class="b" mask="url(#m)" d="M3.5 31.5C13.5 26.8 24 28 32 35.5c8-7.5 18.5-8.7 28.5-4v19C50.5 46 40 47 32 54.5 24 47 13.5 46 3.5 50.5Z"/></svg>\n`
writeFileSync(resolve(out, 'favicon.svg'), cut)

const browser = await chromium.launch()
const shoot = async (html, w, h, name, opts = {}) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(150)
  await page.screenshot({ path: resolve(out, name), omitBackground: !!opts.clear, ...(name.endsWith('.jpg') ? { type: 'jpeg', quality: opts.quality ?? 84 } : {}) })
  await page.close()
  console.log('wrote', name)
}
const base = (css) => `<!doctype html><meta charset="utf-8"><style>*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}${css}</style>`
const symbol = (ink, gap, size) => `<svg viewBox="${SYMBOL_VIEWBOX}" width="${size}" height="${size}">${symbolMarkup(ink, gap)}</svg>`

// Browser-tab PNGs (for browsers that do not take an SVG icon): transparent, the symbol edge to edge.
for (const s of [32, 48]) await shoot(`${base('body{background:transparent}')}<img src="data:image/svg+xml;base64,${Buffer.from(cut.replace(/@media[^}]*\}\}/, '')).toString('base64')}" width="${s}" height="${s}">`, s, s, `favicon-${s}.png`, { clear: true })
// Home-screen icons: warm paper edge to edge (the phone rounds the corners itself). `maskable` keeps the symbol
// inside the middle 80 % circle that Android may crop to.
const tile = (s, share) => `${base(`body{display:grid;place-items:center;background:radial-gradient(120% 120% at 50% 0%,#fffaf0,${BRAND_PAPER} 55%,#fdeecb)}`)}${symbol(BRAND_INK, BRAND_PAPER, Math.round(s * share))}`
await shoot(tile(180, 0.66), 180, 180, 'apple-touch-icon.png')
for (const s of [192, 512]) {
  await shoot(tile(s, 0.68), s, s, `icon-${s}.png`)
  await shoot(tile(s, 0.52), s, s, `maskable-${s}.png`)
}

// ---- one web manifest per language (the name stays "StoryTime"; the description and the start page follow the language)
for (const lang of LANGS) {
  const pages = (await import(`../../src/i18n/${lang}/pages.ts`)).default
  const manifest = {
    name: 'StoryTime',
    short_name: 'StoryTime',
    description: pages.landing.description,
    lang,
    dir: RTL[lang] ? 'rtl' : 'ltr',
    // Relative to this file (…/brand/), so the same manifest works under any base path.
    id: `../${lang}/`,
    start_url: `../${lang}/app/library/`,
    scope: '../',
    display: 'standalone',
    background_color: BRAND_PAPER,
    theme_color: '#fffdf8',
    icons: [
      { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: 'maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
  writeFileSync(resolve(out, `manifest-${lang}.webmanifest`), JSON.stringify(manifest, null, 2) + '\n')
  console.log('wrote', `manifest-${lang}.webmanifest`)
}

// ---- the share picture: the family picture fading into warm paper, the mark and the landing's own headline ---------
const font = (family, pkg, name, w) => `@font-face{font-family:'${family}';font-weight:${w};src:url(${file(`node_modules/@fontsource/${pkg}/files/${name}-${w}-normal.woff2`)})}`
const fonts = [400, 600].map((w) => font('Literata', 'literata', 'literata-latin', w) + font('Noto Serif Hebrew', 'noto-serif-hebrew', 'noto-serif-hebrew-hebrew', w) + font('Noto Naskh Arabic', 'noto-naskh-arabic', 'noto-naskh-arabic-arabic', w)).join('')
const STACK = { ar: "'Noto Naskh Arabic','Literata'", he: "'Noto Serif Hebrew','Literata'", en: "'Literata'", da: "'Literata'" }
const family = dataUri('src/features/landing/assets/family.webp', 'image/webp')
for (const lang of LANGS) {
  const landing = (await import(`../../src/i18n/${lang}/landing.ts`)).default
  const pages = (await import(`../../src/i18n/${lang}/pages.ts`)).default
  const rtl = !!RTL[lang]
  // The words sit at the reading side; the picture fills the other side and fades into the paper (it is never flipped).
  const html = `${base(`${fonts}
body{position:relative;overflow:hidden;background:${BRAND_PAPER};color:${BRAND_INK};font-family:${STACK[lang]},serif}
.pic{position:absolute;inset:0;background:url(${family}) ${rtl ? -335 : 80}px 100%/auto 97% no-repeat}
.fade{position:absolute;inset:0;background:linear-gradient(${rtl ? 'to left' : 'to right'},${BRAND_PAPER} 0,${BRAND_PAPER} 395px,rgb(255 246 230/.8) 440px,rgb(255 246 230/0) 540px),linear-gradient(to bottom,${BRAND_PAPER} 0,${BRAND_PAPER} 19px,rgb(255 246 230/0) 120px),linear-gradient(to top,rgb(255 246 230/.5),rgb(255 246 230/0) 20%)}
.txt{position:absolute;top:0;bottom:0;${rtl ? 'right' : 'left'}:56px;width:372px;display:flex;flex-direction:column;justify-content:center;gap:26px}
.lock{display:flex;align-items:center;gap:14px}
h1{font-weight:600;font-size:${lang === 'ar' ? 48 : 44}px;line-height:${lang === 'ar' ? 1.4 : lang === 'he' ? 1.22 : 1.12};text-wrap:balance}
p{font-size:23px;line-height:${lang === 'ar' ? 1.7 : 1.45};color:#3b545c}
.rule{width:64px;height:4px;border-radius:4px;background:${BRAND_SUN}}`)}
<body dir="${rtl ? 'rtl' : 'ltr'}" lang="${lang}"><div class="pic"></div><div class="fade"></div>
<div class="txt"><div class="lock">${symbol(BRAND_INK, BRAND_PAPER, 76)}<svg viewBox="${WORDMARK_VIEWBOX}" height="48" style="transform:translateY(3px)"><path d="${WORDMARK_PATH}" fill="${BRAND_INK}"/></svg></div>
<div class="rule"></div><h1>${landing.hero.title}</h1><p>${pages.landing.title}</p></div></body>`
  await shoot(html, 1200, 630, `share-${lang}.jpg`)
}
await browser.close()
