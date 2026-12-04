import { backendKind } from '@/data'
import { useOnline } from '@/features/account/online'
import { useLang } from '@/i18n/use-dict'

/** "Test mode" while the local backend is in use: accounts live only in this browser, nothing is charged. Rendered at
 *  the end of the site header (SiteHeader), so it is inside a landmark. */
export function TestModeBanner({ compact = false }: { compact?: boolean }) {
  const { dict } = useLang()
  if (backendKind !== 'local') return null
  const t = dict.account.states
  // Compact (the landing page): on a phone, one small line with the short wording; from 640 px the full sentence,
  // which fits on one line there. Only one of the two is ever displayed.
  if (compact)
    return (
      <p role="note" data-testid="test-mode" className="border-t border-dashed border-ink-muted bg-paper px-4 py-1 text-center text-xs text-ink-muted sm:py-2 sm:text-sm">
        <span className="sm:hidden">{t.testModeShort}</span>
        <span className="max-sm:hidden">{t.testMode}</span>
      </p>
    )
  return (
    <p role="note" data-testid="test-mode" className="border-t border-dashed border-ink-muted bg-paper px-4 py-2 text-center text-sm text-ink-muted">
      {t.testMode}
    </p>
  )
}

/** Shown only while the browser is offline. */
export function OfflineBanner() {
  const { dict } = useLang()
  const online = useOnline()
  if (online) return null
  return (
    <p role="alert" className="sticky top-0 z-20 bg-amber-100 px-4 py-3 text-center font-medium text-amber-950">
      {dict.account.states.offline}
    </p>
  )
}
