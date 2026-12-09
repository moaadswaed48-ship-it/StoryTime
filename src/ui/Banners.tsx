import { backendKind } from '@/data'
import { useOnline } from '@/features/account/online'
import { useLang } from '@/i18n/use-dict'

/**
 * "Test mode" while the local backend is in use: accounts live only in this browser, nothing is charged. One quiet
 * line at the end of the site header (inside a landmark): the short wording on a phone, the full sentence from 640 px
 * (panel 9 Dec, finding 2). Only one of the two is ever displayed.
 */
export function TestModeBanner() {
  const { dict } = useLang()
  if (backendKind !== 'local') return null
  const t = dict.account.states
  return (
    <p role="note" data-testid="test-mode" className="border-t border-ink/8 bg-cream/70 px-4 py-1 text-center text-sm text-ink-muted">
      <span className="sm:hidden">{t.testModeShort}</span>
      <span className="max-sm:hidden">{t.testMode}</span>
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
