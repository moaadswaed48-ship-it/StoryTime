import { useEffect, type ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router'
import { dirOf, FALLBACK, isLang, type Lang } from '@/i18n/config'
import { BOOT } from '@/i18n/boot'
import { NoLanguageNotFound } from '@/ui/NotFound'
import type { Route } from './+types/root'
import './app.css'
// The files a page's first screen is set in, preloaded on that language's pages. The same files src/fonts/fonts.css
// names (Vite gives both the same address).
import naskh600 from './fonts/naskh-600.woff2?url'
import naskh400 from './fonts/naskh-400.woff2?url'
import hebrew600 from '@fontsource/noto-serif-hebrew/files/noto-serif-hebrew-hebrew-600-normal.woff2?url'
import hebrew400 from '@fontsource/noto-serif-hebrew/files/noto-serif-hebrew-hebrew-400-normal.woff2?url'
import latin600 from '@fontsource/literata/files/literata-latin-600-normal.woff2?url'
import latin400 from '@fontsource/literata/files/literata-latin-400-normal.woff2?url'
// Latin inside Arabic text (digits, full stops): the one Literata file Arabic pages use ('Literata Aside').
import latinAside from '@fontsource/literata/files/literata-latin-500-normal.woff2?url'

const HEADING_FONT: Record<Lang, string> = { ar: naskh600, he: hebrew600, en: latin600, da: latin600 }
const BODY_FONT: Record<Lang, string> = { ar: naskh400, he: hebrew400, en: latin400, da: latin400 }
/** The landing page (`/ar/`): its first screen is a headline over a picture, so it preloads the headline weight only. */
const isLanding = (pathname: string) => pathname.split('/').filter(Boolean).length <= 1
/** Where the brand's static files are served from (public/brand/). */
const BRAND = `${import.meta.env.BASE_URL}brand/`

/** The language a URL is in: its first segment, English for the lab, the fallback otherwise. */
function langOf(pathname: string): Lang {
  const seg = pathname.split('/')[1]
  if (seg === 'lab') return 'en'
  return isLang(seg) ? seg : FALLBACK
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  const dir = dirOf(lang)
  // Pages served by the SPA fallback were rendered for "/": put the right language on <html> once in the browser.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])
  return (
    <html lang={lang} dir={dir}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* Preview builds (NOINDEX=1): on every page, the SPA fallback included, so no URL of the preview is indexed. */}
        {__NOINDEX__ && <meta name="robots" content="noindex, nofollow" />}
        {/* The brand's icons (public/brand/, drawn by scripts/brand/build-icons.mjs from the one mark): an SVG for
            browsers that take one, PNGs for the rest, the home-screen icon, and the web manifest of this language. */}
        <link rel="icon" href={`${BRAND}favicon.svg`} type="image/svg+xml" />
        <link rel="icon" href={`${BRAND}favicon-32.png`} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href={`${BRAND}apple-touch-icon.png`} sizes="180x180" />
        <link rel="manifest" href={`${BRAND}manifest-${lang}.webmanifest`} />
        <meta name="theme-color" content="#fffdf8" />
        <meta name="apple-mobile-web-app-title" content="StoryTime" />
        {/* Only what the first screen needs, per language: the headline weight of the page's own script, and on pages
            that open with running text (plans, help, legal, forms) the text weight too. Without them the words first
            draw in a stand-in font and jump when the real one arrives (a layout shift Lighthouse counted, 5 and
            12 Dec 2026). The landing keeps to the headline, so its picture is not kept waiting. The other weights
            load when their text is first drawn (font-display: swap). */}
        <link rel="preload" href={HEADING_FONT[lang]} as="font" type="font/woff2" crossOrigin="anonymous" />
        {!isLanding(pathname) && <link rel="preload" href={BODY_FONT[lang]} as="font" type="font/woff2" crossOrigin="anonymous" />}
        {!isLanding(pathname) && lang === 'ar' && <link rel="preload" href={latinAside} as="font" type="font/woff2" crossOrigin="anonymous" />}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

/** Shown while a client-only page (the app, the lab) loads in the browser. Wordless on purpose: no language is known yet. */
export function HydrateFallback() {
  return <div className="grid min-h-dvh place-items-center" aria-busy="true"><span className="size-8 animate-spin rounded-full border-2 border-line border-t-ink motion-reduce:animate-none" /></div>
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500
  const { pathname } = useLocation()
  if (import.meta.env.DEV && !isRouteErrorResponse(error)) console.error(error)
  if (status === 404) return <NoLanguageNotFound />
  // Anything else (most often a part of the page that did not arrive): a calm card in the page's language with one
  // button that loads the page again, never a bare number (panel 9 Dec, finding 22).
  const lang = langOf(pathname)
  const t = BOOT[lang]
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-paper p-6" lang={lang} dir={dirOf(lang)} data-testid="load-error">
      <div className="flex max-w-md flex-col items-center gap-4 rounded-card bg-surface p-8 text-center shadow-soft">
        <h1 className="text-2xl font-semibold text-balance">{t.title}</h1>
        <p className="text-ink-muted">{t.lead}</p>
        <button type="button" onClick={() => location.reload()} className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-paper">{t.retry}</button>
      </div>
    </main>
  )
}
