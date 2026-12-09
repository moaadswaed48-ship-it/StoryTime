import { useState } from 'react'
import { Link } from 'react-router'
import { DEMO_EMAIL } from '@/data/demo-login'
import { isPassCurrent, isTrialActive, isTrialEnded } from '@/data/rules'
import { AGE_GROUPS, type AccessSnapshot } from '@/data/types'
import { fmt, formatDate, formatTimeLeft } from '@/i18n/format'
import { plural } from '@/i18n/plural'
import { useSession } from '@/features/account/session'
import { IconCheck } from '@/features/family/icons'
import { useLang } from '@/i18n/use-dict'
import { localPath } from '@/seo/paths'
import { Button, ButtonLink, Notice } from '@/ui/controls'

const DISMISS_KEY = 'storytime.access.dismissed'

/**
 * What the account can open right now, said calmly: the trial counter, the active passes, or the one screen that
 * says a trial or pass has ended (stories lock; profiles and progress are kept). "See passes" goes to the plans
 * inside the app, which sit behind the parent gate.
 */
export function AccessPanel({ access, onStartTrial }: { access: AccessSnapshot; onStartTrial?: () => void }) {
  const { lang, dict } = useLang()
  const t = dict.commerce.access
  const [dismissed, setDismissed] = useState(() => {
    try { return sessionStorage.getItem(DISMISS_KEY) === '1' } catch { return false }
  })
  const dismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1') } catch { /* private tab */ }
    setDismissed(true)
  }
  const plans = localPath(lang, 'plans')
  const current = access.passes.filter((p) => isPassCurrent(p, access.now))
  const currentGroups = new Set(current.map((p) => p.ageGroup))
  const endedGroups = AGE_GROUPS.filter((g) => !currentGroups.has(g) && access.passes.some((p) => p.ageGroup === g && p.status === 'active' && new Date(p.endsAt) <= new Date(access.now)))
  const trialActive = isTrialActive(access.trial, access.now)
  const session = useSession()
  // The hidden preview's shared account holds every age group: said so (panel 9 Dec, finding 14). Never in a launch build.
  const demo = __DEMO_ACCOUNT__ && session.status === 'signed-in' && session.account?.email === DEMO_EMAIL
  // The last day of any current pass (one line for them all, panel 9 Dec, finding 19).
  const lastEnd = current.reduce((m, p) => (p.endsAt > m ? p.endsAt : m), '')

  return (
    <div className="flex flex-col gap-3" data-testid="access-panel">
      {trialActive && access.trial && (
        <Notice tone="info" title={fmt(t.trialActive, { left: formatTimeLeft(access.trial.endsAt, access.now, lang) })}>
          {access.trialOpened && (
            <p className="font-medium" data-testid="trial-opened">
              {fmt(dict.stories.library.trialOpened, { n: access.trialOpened.length, total: access.trial.storyIds.length })}
            </p>
          )}
          <p>{t.trialStoriesNote}</p>
        </Notice>
      )}
      {/* Current passes: one quiet line, however many there are, with the details in Settings. */}
      {!!current.length && (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-muted" data-testid="passes-line">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-green-800 text-white"><IconCheck className="size-4" /></span>
          <span className="font-medium text-ink">
            {current.length === 1
              ? fmt(t.activePass, { group: dict.commerce.groups[current[0]!.ageGroup], date: formatDate(current[0]!.endsAt, lang) })
              : plural(lang, current.length, t.passesActive)}
          </span>
          {current.length > 1 && <span>· {fmt(dict.account.settings.passUntil, { date: formatDate(lastEnd, lang) })}</span>}
          <Link to={`${localPath(lang, 'app/settings')}#passes`} className="inline-flex min-h-11 items-center underline underline-offset-4">{t.passDetails}</Link>
          {demo && <span className="basis-full text-sm" data-testid="demo-note">{t.demoNote}</span>}
        </p>
      )}
      {!dismissed && endedGroups.map((g) => (
        <Notice key={g} tone="warning" title={t.passEndedTitle} action={<><ButtonLink to={plans}>{t.buyNew}</ButtonLink><Button variant="secondary" onClick={dismiss}>{t.notNow}</Button></>}>
          <p>{fmt(t.passEndedLead, { group: dict.commerce.groups[g] })}</p>
        </Notice>
      ))}
      {!dismissed && !current.length && !endedGroups.length && isTrialEnded(access.trial, access.now) && (
        <Notice tone="warning" title={t.trialEndedTitle} action={<><ButtonLink to={plans}>{t.seePasses}</ButtonLink><Button variant="secondary" onClick={dismiss}>{t.notNow}</Button></>}>
          <p>{t.trialEndedLead}</p>
        </Notice>
      )}
      {!access.trial && !current.length && !endedGroups.length && (
        <Notice tone="info" title={t.noAccessTitle} action={<>{onStartTrial && <Button onClick={onStartTrial}>{t.startTrial}</Button>}<ButtonLink to={plans} variant="secondary">{t.seePasses}</ButtonLink></>}>
          <p>{t.noAccessLead}</p>
        </Notice>
      )}
    </div>
  )
}
