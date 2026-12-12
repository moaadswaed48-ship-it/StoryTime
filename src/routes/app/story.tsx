import type { ComponentType, ReactNode, SVGProps } from 'react'
import { Link, useParams } from 'react-router'
import { useAccess } from '@/features/access/useAccess'
import { errorText } from '@/features/account/messages'
import { nothingOpenForClass } from '@/features/classroom/classroom'
import { ClassroomGrownUpNote, ClassroomSwitch } from '@/features/classroom/Classroom'
import { useClassroom } from '@/features/classroom/useClassroom'
import { Cover } from '@/features/family/Cover'
import { DoorDo, DoorListen, DoorRead, DoorWatch, IconArrow, IconCheck, IconHeart, IconLock } from '@/features/family/icons'
import { usePrefs } from '@/features/family/prefs'
import { useFavourites, useLearners, useProgress } from '@/features/family/useFamily'
import { useStory } from '@/features/family/useStory'
import { fmt } from '@/i18n/format'
import { useLang } from '@/i18n/use-dict'
import { privateMeta } from '@/seo/meta'
import { localPath } from '@/seo/paths'
import { Button, ButtonLink, Notice, PlaceholderTag, Spinner } from '@/ui/controls'
import { NotFoundContent } from '@/ui/NotFound'
import { ComingSoon, type DoorProps } from '@/features/family/ComingSoon'

export const meta = () => privateMeta('StoryTime')

/**
 * The storybook page: the book's own place (owner's request E1, E2). Read, Listen, Watch and Do are four large
 * doors, always all visible, each a picture and one word, so a small child can choose without reading. A door
 * that cannot open yet stays in place and says why (no recording, film not ready, no activity): nothing is hidden.
 * Locked (no trial or pass for this story): cover, title and a short line; the doors lead to the passes, which sit
 * behind the parent gate. In classroom mode nothing on the class screen leads to the passes: the doors stay in place
 * with their lock but do not open, and the note is for the grown-up, the same as the class library's when nothing
 * is open (recheck 27 Nov, N2).
 */
export default function Storybook() {
  const { lang, dict } = useLang()
  const t = dict.stories.doors
  const { id = '' } = useParams()
  const { summary, content, error, loading, reload, storyLang } = useStory(id)
  const { active } = useLearners()
  const progress = useProgress(active?.id ?? null)
  const [prefs, setPrefs] = usePrefs()
  const favourites = useFavourites(active?.id ?? null)
  const p = progress.byStory[id]
  const room = useClassroom()
  const { access } = useAccess()

  if (loading && !summary) return <Spinner label={dict.account.states.loading} />
  // A story that does not exist (an old link, a typo): the app's not-found, not an error to retry (panel 9 Dec, 4).
  if (!summary && error === 'not_found') return <NotFoundContent />
  if (!summary) {
    return (
      <Notice tone="error" title={errorText(dict, error ?? 'not_found')} action={<><Button onClick={reload}>{dict.account.errors.retry}</Button><ButtonLink to={localPath(lang, 'app/library')} variant="secondary">{t.backToLibrary}</ButtonLink></>} />
    )
  }
  const locked = error === 'locked'
  const base = localPath(lang, `app/story/${id}`)
  // A locked door leads to the passes for a family; on the class screen it does not open at all.
  const plans = room.on ? null : localPath(lang, 'plans')
  const f = summary.features
  const hasListen = content ? content.pages.some((x) => x.readAlong) : f?.listen ?? true
  const hasFilm = content ? !!content.film?.videoUrl : f?.film ?? true
  const hasActivity = content ? !!content.activity : f?.activity ?? true
  const credit = (content?.credit ?? summary.credit) === 'author' ? t.authorCredit : t.storyCredit
  const doors: DoorProps[] = [
    { picture: DoorRead, word: t.read, hint: t.readHint, to: locked ? plans : `${base}/read`, locked, testId: 'door-read', tint: '#f6e7c8' },
    { picture: DoorListen, word: t.listen, hint: t.listenHint, to: locked ? plans : hasListen ? `${base}/read?listen=1` : null, locked, testId: 'door-listen', tint: '#dcebef',
      note: !locked && hasListen && summary.isSample ? t.testRecording : undefined },
    { picture: DoorWatch, word: t.watch, hint: t.watchHint, to: locked ? plans : hasFilm ? `${base}/watch` : null, locked, testId: 'door-watch', tint: '#f3dfe6' },
    { picture: DoorDo, word: t.do, hint: t.doHint, to: locked ? plans : hasActivity ? `${base}/do` : null, locked, testId: 'door-do', tint: '#e2eed8',
      note: !locked && !hasActivity ? t.noActivity : undefined },
  ]
  // Not yet made (not locked, no file): the voice and the film wait in the "on the way" card.
  const isSoon = (d: DoorProps) => !locked && !d.to && (d.testId === 'door-listen' || d.testId === 'door-watch')
  const ready = doors.filter((d) => !isSoon(d))
  const soon = doors.filter(isSoon)

  return (
    <article className="flex flex-col gap-8" data-testid="storybook" data-state={locked ? 'locked' : content ? 'open' : 'error'}>
      <Link to={localPath(lang, 'app/library')} className="inline-flex min-h-11 items-center gap-2 self-start font-medium underline-offset-4 hover:underline">
        <IconArrow className="size-5 -scale-x-100 rtl:scale-x-100" />
        {t.backToLibrary}
      </Link>

      <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-end sm:text-start">
        <Cover story={summary} locked={locked} className="h-56 w-[10.5rem] shrink-0 sm:h-64 sm:w-48" />
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold text-balance sm:text-4xl" lang={storyLang}><bdi>{content?.title ?? summary.title}</bdi></h1>
          <p className="flex flex-wrap items-center justify-center gap-2 text-ink-muted sm:justify-start">
            <span>{credit}</span>
            <span aria-hidden="true">·</span>
            <span>{summary.ageGroups.map((g) => dict.commerce.groups[g]).join(' · ')}</span>
            {summary.isSample && <PlaceholderTag>{dict.commerce.access.sample}</PlaceholderTag>}
          </p>
          {summary.teaser && <p className="max-w-prose text-lg" lang={storyLang}>{summary.teaser}</p>}
          {active && favourites.ids && (() => {
            const on = favourites.ids.includes(id)
            return (
              <button type="button" data-state={on ? 'on' : 'off'} onClick={() => void favourites.toggle(id)} data-testid="favourite"
                className="inline-flex min-h-12 items-center gap-2 self-center rounded-full bg-surface px-4 font-medium shadow-soft ring-1 ring-ink/10 data-[state=on]:bg-sun-soft data-[state=on]:ring-ink/40 sm:self-start">
                <IconHeart filled={on} className={`size-6 ${on ? 'text-[#b3261e]' : ''}`} />
                {on ? dict.stories.library.removeFavourite : dict.stories.library.addFavourite}
              </button>
            )
          })()}
          {p && !locked && (
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-ink-muted sm:justify-start" data-testid="story-progress">
              {p.lastPage && <li className="inline-flex items-center gap-1"><IconCheck className="size-4" />{fmt(t.progressRead, { n: p.lastPage })}</li>}
              {p.filmWatched && <li className="inline-flex items-center gap-1"><IconCheck className="size-4" />{t.progressWatched}</li>}
              {p.activityDone && <li className="inline-flex items-center gap-1"><IconCheck className="size-4" />{t.progressDone}</li>}
            </ul>
          )}
        </div>
      </header>

      {/* On the class screen no button leads to the passes (for grown-ups, outside classroom mode). */}
      {locked && room.on && access && nothingOpenForClass(access) && <ClassroomGrownUpNote access={access} />}
      {locked && room.on && !(access && nothingOpenForClass(access)) && (
        <Notice title={t.lockedTitle}><p>{dict.stories.classroom.lockedLead}</p></Notice>
      )}
      {locked && !room.on && plans && (
        <Notice title={t.lockedTitle} action={<ButtonLink to={plans}>{dict.commerce.access.seePasses}</ButtonLink>}>
          <p>{t.lockedLead}</p>
        </Notice>
      )}
      {error && !locked && <Notice tone="error" action={<Button onClick={reload}>{dict.account.errors.retry}</Button>}>{errorText(dict, error)}</Notice>}

      {room.available && !room.on && !locked && <ClassroomSwitch className="w-full sm:w-auto sm:self-start" />}

      {!locked && content && !prefs.hintSeen && !room.on && (
        <div role="note" className="flex flex-col gap-3 rounded-card bg-cream p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5" data-testid="doors-hint">
          <div>
            <p className="font-semibold">{t.hintTitle}</p>
            <p className="text-ink-muted">{t.hintLead}</p>
          </div>
          <Button variant="secondary" className="shrink-0 whitespace-nowrap" onClick={() => setPrefs({ hintSeen: true })}>{t.hintDismiss}</Button>
        </div>
      )}

      <nav aria-label={t.legend}>
        {/* Open (or locked) doors are big pictures. Doors that cannot open yet (no voice, no film) do not stand there
            as dead boxes: they wait together in one warm "on the way" card below, still shown, still named, and the
            family reads and plays meanwhile (panel 9 Dec, finding 3). */}
        <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${ready.length > 2 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'}`} data-testid="doors">
          {ready.map((d) => <Door key={d.testId} {...d} />)}
        </ul>
        {!!soon.length && <ComingSoon doors={soon} lead={soon.length === 2 ? t.soonBoth : soon[0]!.testId === 'door-listen' ? t.soonListen : t.soonWatch} />}
      </nav>
    </article>
  )
}


function Door({ picture: Picture, word, hint, to, locked, note, testId, tint }: DoorProps) {
  const body = (extra?: ReactNode) => (
    <>
      <span className="relative grid size-24 place-items-center rounded-full sm:size-28" style={{ background: tint }}>
        <Picture className="size-16 sm:size-20" style={{ ['--door-tint' as string]: '#fffdf8' }} />
        {locked && <span className="absolute -end-1 -top-1 grid size-9 place-items-center rounded-full bg-ink text-paper"><IconLock className="size-5" /></span>}
      </span>
      <span className="text-2xl font-semibold">{word}</span>
      <span className="text-base text-ink-muted">{hint}</span>
      {extra}
    </>
  )
  const cls = 'flex h-full min-h-52 flex-col items-center justify-center gap-2 rounded-card p-4 text-center'
  return (
    <li>
      {to ? (
        <Link to={to} data-testid={testId} data-state={locked ? 'locked' : 'open'} className={`${cls} bg-surface shadow-soft transition-[box-shadow,transform] duration-200 ease-out hover:shadow-[0_2px_4px_rgb(18_49_58/0.06),0_18px_36px_-16px_rgb(18_49_58/0.35)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100`}>
          {body(note && <span className="mt-1 rounded-full bg-sun-soft px-3 py-0.5 text-sm font-medium">{note}</span>)}
        </Link>
      ) : (
        // Locked on the class screen (with its lock, no link to the passes), or a story without an activity.
        <div data-testid={testId} data-state={locked ? 'locked' : 'unavailable'} aria-disabled="true" className={`${cls} bg-surface/70`}>
          {body(note && <span className="mt-1 text-sm font-medium text-ink">{note}</span>)}
        </div>
      )}
    </li>
  )
}

