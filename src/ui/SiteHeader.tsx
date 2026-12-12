import { useEffect, useId, useRef, useState, type ComponentType, type SVGProps } from 'react'
import { Link, useLocation } from 'react-router'
import { DEMO_EMAIL } from '@/data/demo-login'
import { useSession } from '@/features/account/session'
import { ENDONYM, LANGS, dirOf } from '@/i18n/config'
import { useLang } from '@/i18n/use-dict'
import { localPath } from '@/seo/paths'
import { TestModeBanner } from './Banners'
import { BrandLockup } from './Brand'

/**
 * The site's two headers (panel 9 Dec, finding 2: the landing and the app were mixed, and the chrome took a third
 * of a phone screen).
 *
 * `public` (the landing and every public page): one slim row, the name, one language menu, and the way in: "Sign in"
 * and "Free trial" for a visitor, "My library" once signed in. No app menu here.
 *
 * `app` (inside the signed-in app): the name and the app's own menu (Library, Collections, Settings, and the owner's
 * area for the owner). On a phone the menu is a bar at the bottom of the screen, under the thumb (AppTabBar); from
 * 640 px it sits in the header row. The app has no language switch in its header: the language is a setting.
 *
 * Every screen has exactly one language control: this menu on public pages, the Language part of Settings in the
 * app. The test-mode notice closes the header as one quiet line. The page you are on is marked (aria-current);
 * nothing appears only on hover. The header, footer and tab bar carry `data-site-chrome` so the reader can make
 * them inert while a book is open (finding 16).
 */
export function SiteHeader({ variant = 'public' }: { variant?: 'public' | 'app' }) {
  const { lang, dict } = useLang()
  const session = useSession()
  const signedIn = session.status === 'signed-in'
  const t = dict.common
  return (
    <header className="relative z-30 bg-surface/95 shadow-[0_1px_0_rgb(18_49_58/0.08)] backdrop-blur-[2px]" data-site-chrome="" data-header={variant}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-3 focus:text-paper">
        {t.skipToContent}
      </a>
      <div className="mx-auto flex min-h-14 max-w-5xl items-center gap-0.5 px-2.5 min-[400px]:gap-2 min-[400px]:px-4 sm:min-h-16 sm:gap-4">
        <Link to={localPath(lang, variant === 'app' ? 'app/library' : '')} className="me-auto inline-flex min-h-11 shrink-0 items-center rounded-control transition-opacity duration-200 ease-out active:opacity-70 motion-reduce:transition-none" data-testid="brand">
          {/* On a narrow phone beside the language menu and two buttons, the mark is a size smaller. */}
          <BrandLockup name={t.siteName} size="sm" className="min-[440px]:hidden" wordClass={variant === 'public' && !signedIn ? 'max-[349.98px]:hidden' : ''} />
          <BrandLockup name={t.siteName} className="max-[439.98px]:hidden" />
        </Link>
        {variant === 'app' ? (
          <AppMenu className="max-sm:hidden" />
        ) : (
          <>
            {/* A visitor's row holds four things; on a phone the language button is its globe alone (the name is
                still read out, and the open menu lists the four languages by name). */}
            <LanguageMenu compact={!signedIn} />
            {signedIn ? (
              <Link to={localPath(lang, 'app/library')} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-ink px-4 font-medium text-paper" data-testid="header-library">
                {t.nav.myLibrary}
              </Link>
            ) : (
              <nav aria-label={t.menu} className="flex shrink-0 items-center gap-1" data-testid="public-menu">
                <Link to={localPath(lang, 'sign-in')} className="inline-flex min-h-11 items-center rounded-full px-2 font-medium whitespace-nowrap hover:bg-sun-soft/60 min-[400px]:px-2.5 sm:px-4">{t.nav.signInShort}</Link>
                <Link to={localPath(lang, 'sign-up')} className="inline-flex min-h-11 items-center rounded-full bg-ink px-3 font-medium whitespace-nowrap text-paper min-[400px]:px-4">{t.nav.startTrial}</Link>
              </nav>
            )}
          </>
        )}
      </div>
      {/* Inside the header, so it sits in a landmark like everything else on the page (axe "region"). */}
      <TestModeBanner />
    </header>
  )
}

type Item = { page: string; label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }

/** The app's own menu: Library, Collections, Settings, and the owner's area for the owner (or the preview's demo account). */
function useAppItems(): Item[] {
  const { dict } = useLang()
  const session = useSession()
  const t = dict.common.nav
  const account = session.status === 'signed-in' ? session.account : null
  // The hidden preview's demo account may look at the owner's area, read only (panel 9 Dec, finding 15).
  const owner = account?.role === 'owner' || (__DEMO_ACCOUNT__ && account?.email === DEMO_EMAIL)
  return [
    { page: 'app/library', label: t.library, Icon: TabLibrary },
    { page: 'app/collections', label: t.collections, Icon: TabCollections },
    { page: 'app/settings', label: t.settings, Icon: TabSettings },
    ...(owner ? [{ page: 'app/owner', label: t.owner, Icon: TabOwner }] : []),
  ]
}

function useIsHere() {
  const { lang } = useLang()
  const { pathname } = useLocation()
  const here = pathname.replace(/\/+$/, '')
  return (page: string) => {
    const to = localPath(lang, page).replace(/\/+$/, '')
    // A storybook page belongs to the library.
    if (page === 'app/library' && here.startsWith(localPath(lang, 'app/story').replace(/\/+$/, ''))) return true
    return here === to || here.startsWith(`${to}/`)
  }
}

function AppMenu({ className = '' }: { className?: string }) {
  const { lang, dict } = useLang()
  const items = useAppItems()
  const isHere = useIsHere()
  return (
    <nav aria-label={dict.common.menu} data-testid="main-menu" className={`flex items-center gap-1 ${className}`}>
      {items.map(({ page, label }) => (
        <Link key={page} to={localPath(lang, page)} aria-current={isHere(page) ? 'page' : undefined}
          className="inline-flex min-h-11 items-center rounded-full px-4 font-medium hover:bg-sun-soft/60 aria-[current=page]:bg-ink aria-[current=page]:text-paper">
          {label}
        </Link>
      ))}
    </nav>
  )
}

/** The app's menu on a phone: a bar at the bottom of the screen, under the thumb, with a picture and a word each. */
export function AppTabBar() {
  const { lang, dict } = useLang()
  const items = useAppItems()
  const isHere = useIsHere()
  return (
    <nav aria-label={dict.common.menu} data-testid="tab-bar" data-site-chrome=""
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-surface/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(18_49_58/0.35)] sm:hidden">
      <ul className="mx-auto flex max-w-lg">
        {items.map(({ page, label, Icon }) => {
          const current = isHere(page)
          return (
            <li key={page} className="min-w-0 flex-1">
              <Link to={localPath(lang, page)} aria-current={current ? 'page' : undefined}
                className="group flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 text-sm font-medium text-ink-muted aria-[current=page]:text-ink">
                <span className="grid h-8 w-14 place-items-center rounded-full transition-colors duration-200 ease-out group-aria-[current=page]:bg-sun-soft motion-reduce:transition-none">
                  <Icon className="size-6" />
                </span>
                <span className="max-w-full truncate">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/**
 * The one language control of a public page: a button with the current language that opens the four, each in its
 * own name. Opens on tap (never on hover), closes on choosing, on Escape or on a tap elsewhere.
 */
export function LanguageMenu({ compact = false }: { compact?: boolean }) {
  const { lang, dict } = useLang()
  const { pathname, search } = useLocation()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const listId = useId()
  // The same page in another language: swap the first segment.
  const page = pathname.split('/').slice(2).filter(Boolean).join('/')
  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => (document.removeEventListener('pointerdown', away), document.removeEventListener('keydown', esc))
  }, [open])
  useEffect(() => setOpen(false), [pathname])
  return (
    <div ref={box} className="relative shrink-0" data-testid="language-menu">
      <button type="button" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 font-medium hover:bg-sun-soft/60 aria-expanded:bg-sun-soft sm:px-3">
        <IconGlobe className={`shrink-0 ${compact ? 'size-6 min-[480px]:size-5' : 'size-5'}`} />
        <span className="sr-only">{dict.common.language}: </span>
        <span lang={lang} className={compact ? 'max-[479.98px]:sr-only' : ''}>{ENDONYM[lang]}</span>
      </button>
      <nav id={listId} aria-label={dict.common.language} hidden={!open}
        className="absolute end-0 top-full z-50 mt-2 w-48 rounded-[1.25rem] bg-surface p-2 shadow-[0_18px_40px_-18px_rgb(18_49_58/0.45)] ring-1 ring-ink/10">
        <ul className="flex flex-col">
          {LANGS.map((l) => (
            <li key={l}>
              <Link to={`${localPath(l, page)}${search}`} lang={l} dir={dirOf(l)} hrefLang={l} aria-current={l === lang ? 'true' : undefined}
                className="flex min-h-12 items-center justify-between gap-2 rounded-control px-3 text-start font-medium hover:bg-sun-soft/60 aria-[current]:bg-sun-soft">
                {ENDONYM[l]}
                {l === lang && <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

type P = SVGProps<SVGSVGElement>
const line = (p: P) => ({ 'aria-hidden': true as const, focusable: false as const, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24', ...p })
const IconGlobe = (p: P) => <svg {...line(p)}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5Z" /></svg>
const TabLibrary = (p: P) => <svg {...line(p)}><path d="M4 19.5h16M6.5 18.5V6.5M10 18.5V4.5M13.5 18.5V7.5l3.6-1 2.4 12" /></svg>
const TabCollections = (p: P) => <svg {...line(p)}><rect x="4" y="9" width="16" height="11" rx="2.5" /><path d="M6.5 6h11M9 3.5h6" /></svg>
const TabSettings = (p: P) => <svg {...line(p)}><path d="M5 7h9M18 7h1M5 17h1M10 17h9" /><circle cx="16" cy="7" r="2.2" /><circle cx="8" cy="17" r="2.2" /></svg>
const TabOwner = (p: P) => <svg {...line(p)}><path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-2.5Z" /><path d="m9 12 2 2 4-4" /></svg>
