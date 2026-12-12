import { Link } from 'react-router'
import { useSession } from '@/features/account/session'
import { dirOf, ENDONYM, LANGS } from '@/i18n/config'
import { useLang } from '@/i18n/use-dict'
import { localPath } from '@/seo/paths'
import { BrandLockup, BrandSymbol } from './Brand'
import { PageTitle, Shell } from './Shell'

/**
 * The not-found page in the visitor's language: what happened in one line, the way home, and Help. `withTitle` when
 * shown by an error boundary, which has no route meta to give the tab its title.
 */
export function NotFoundPage({ withTitle = false }: { withTitle?: boolean }) {
  const { dict } = useLang()
  const t = dict.common
  return (
    <Shell>
      {withTitle && <title>{`${t.notFound} · ${t.siteName}`}</title>}
      <NotFoundContent />
    </Shell>
  )
}

/**
 * The not-found message itself, in the page's language (panel 9 Dec, finding 4): also used inside the app for an
 * unknown app address or a story that does not exist, where the app's own frame is already around it. A signed-in
 * family is offered the library first; everyone gets the start page and Help.
 */
export function NotFoundContent() {
  const { lang, dict } = useLang()
  const t = dict.common
  const signedIn = useSession().status === 'signed-in'
  return (
    <div data-testid="not-found" className="mx-auto flex max-w-xl flex-col items-center gap-2 py-6 text-center">
      {/* The brand's own book and light, large and quiet, on a soft disc of the page's golden colour. */}
      <span className="mb-3 grid size-36 place-items-center rounded-full bg-sun-soft/70 [--brand-gap:#fde9bd]" aria-hidden="true">
        <BrandSymbol className="size-24" />
      </span>
      <PageTitle title={t.notFound} lead={t.notFoundLead} />
      <ul className="-mt-4 flex flex-wrap justify-center gap-3">
        {signedIn && (
          <li><Link to={localPath(lang, 'app/library')} className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-paper">{t.nav.myLibrary}</Link></li>
        )}
        <li>
          <Link to={localPath(lang)} className={`inline-flex min-h-12 items-center rounded-full px-6 font-medium ${signedIn ? 'bg-surface ring-1 ring-ink/25' : 'bg-ink text-paper'}`}>{t.notFoundHome}</Link>
        </li>
        <li>
          <Link to={localPath(lang, 'help')} className="inline-flex min-h-12 items-center rounded-full px-5 underline underline-offset-4">{t.footer.help}</Link>
        </li>
      </ul>
    </div>
  )
}

/**
 * A 404 outside any language (the address does not start with one): the number, and each language's home page by
 * its own name, so nobody is left on a dead end. No dictionary is loaded here, so there are no other words.
 */
export function NoLanguageNotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center p-6 text-center" data-testid="not-found">
      {/* No route meta here; the working name is the same in every language (as on the language picker). */}
      <title>404 · StoryTime</title>
      <div className="flex flex-col items-center gap-6">
        <BrandLockup name="StoryTime" size="lg" className="[--brand-gap:#fff6e6]" />
        <h1 className="text-5xl font-semibold tabular-nums text-ink-muted">404</h1>
        <ul className="flex flex-wrap justify-center gap-2">
          {LANGS.map((l) => (
            <li key={l}>
              <Link to={localPath(l)} lang={l} dir={dirOf(l)} hrefLang={l} className="inline-flex min-h-12 items-center rounded-full bg-surface px-6 text-lg font-medium shadow-soft transition-transform duration-200 ease-out active:scale-[0.97] motion-reduce:transition-none">{ENDONYM[l]}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
