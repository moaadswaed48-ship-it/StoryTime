import { Link } from 'react-router'
import { useLang } from '@/i18n/use-dict'
import { LEGAL_DOCS, localPath } from '@/seo/paths'

/**
 * Footer on every page, tidy (panel 9 Dec, finding 2): the three links people need, then a tap-to-open "More" with
 * the plans and the six legal pages (src/seo/paths.ts LEGAL_DOCS), then the business details, still a visible
 * placeholder. "Cancel a purchase" stays in plain sight in every footer, as the consumer law asks (legal checklist
 * items 9-10). No language picker here: each screen has one language control (the header's, or Settings in the app).
 */
export function SiteFooter({ app = false }: { app?: boolean }) {
  const { lang, dict } = useLang()
  const f = dict.common.footer
  const more: (readonly [string, string])[] = [
    [localPath(lang, 'plans'), dict.common.nav.plans],
    ...LEGAL_DOCS.map((d) => [localPath(lang, `legal/${d}`), dict.pages.legal[d]] as const),
  ]
  const link = 'inline-flex min-h-11 items-center rounded-full px-3 underline-offset-4 hover:underline'
  return (
    <footer className={`mt-16 bg-cream/60 ${app ? 'max-sm:pb-20' : ''}`} data-site-chrome="">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6">
        <nav aria-label={f.label}>
          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <li><Link to={localPath(lang, 'cancel-purchase')} className={`${link} font-semibold underline`}>{f.cancelPurchase}</Link></li>
            <li><Link to={localPath(lang, 'help')} className={link}>{f.help}</Link></li>
            <li><Link to={localPath(lang, 'contact')} className={link}>{f.contact}</Link></li>
            <li className="basis-full sm:basis-auto">
              <details className="group" data-testid="footer-more">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 font-medium hover:bg-sun-soft/60 [&::-webkit-details-marker]:hidden">
                  {f.more}
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ul className="mt-1 grid gap-x-2 ps-1 sm:grid-cols-2">
                  {more.map(([to, label]) => <li key={to}><Link to={to} className={link}>{label}</Link></li>)}
                </ul>
              </details>
            </li>
          </ul>
        </nav>
        <p className="px-3 text-sm text-ink-muted">
          <span className="me-2 inline-flex rounded-full bg-ink/8 px-2.5 py-0.5 text-sm font-medium">{dict.commerce.plans.placeholderBadge}</span>
          {f.business}
        </p>
      </div>
    </footer>
  )
}
