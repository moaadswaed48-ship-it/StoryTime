import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { errorText } from '@/features/account/messages'
import { useClassroom } from '@/features/classroom/useClassroom'
import { Film } from '@/features/film/Film'
import { ComingSoon } from '@/features/family/ComingSoon'
import { DoorDo, DoorRead, DoorWatch, IconArrow } from '@/features/family/icons'
import { usePrefs } from '@/features/family/prefs'
import { useLearners, useProgress } from '@/features/family/useFamily'
import { useStory } from '@/features/family/useStory'
import { useLang } from '@/i18n/use-dict'
import { privateMeta } from '@/seo/meta'
import { NotFoundContent } from '@/ui/NotFound'
import { localPath } from '@/seo/paths'
import { Button, ButtonLink, Notice, Spinner } from '@/ui/controls'

export const meta = () => privateMeta('StoryTime')

/**
 * "Watch": the story's film, on its own calm page, with a way back to the storybook. In classroom mode (a teacher's
 * big screen) the film takes as much of the screen as fits above its controls, with larger controls and captions
 * (film.css), and a large way back. On a short, wide screen (a phone held sideways) the film, its controls and the
 * way back all fit the screen's height without scrolling: the way back sits beside the film and the film is as big
 * as the height allows (film.css "watch-room"; review 26 Nov, 5, and recheck 27 Nov, N1).
 */
export default function Watch() {
  const { lang, dict } = useLang()
  const { id = '' } = useParams()
  const { summary, content, error, loading, reload } = useStory(id)
  const { active } = useLearners()
  const progress = useProgress(active?.id ?? null)
  const [prefs, setPrefs] = usePrefs()
  const save = progress.save
  const onWatched = useCallback(() => void save(id, { filmWatched: true }), [save, id])
  const onCaptions = useCallback((on: boolean) => setPrefs({ captions: on }), [setPrefs])
  const onPosition = useCallback((at: number | null) => void save(id, { filmPositionS: at }), [save, id])
  const title = content?.title ?? summary?.title ?? ''
  const room = useClassroom().on
  // A story that does not exist: the app's not-found (panel 9 Dec, finding 4).
  if (!loading && !summary && error === 'not_found') return <NotFoundContent />

  return (
    <div className={`mx-auto flex w-full flex-col ${room ? 'watch-room max-w-[max(28rem,calc((100dvh-22rem)*16/9))] min-w-0 gap-3' : 'max-w-4xl gap-5'}`}
      data-film={room && content?.film?.videoUrl ? '' : undefined} data-testid="watch-page">
      <Link to={localPath(lang, `app/story/${id}`)} className={`inline-flex items-center gap-2 self-start font-medium underline-offset-4 hover:underline ${room ? 'min-h-14 rounded-control border border-ink/30 bg-surface px-4 text-lg no-underline' : 'min-h-11'}`}>
        <IconArrow className={`${room ? 'size-7' : 'size-5'} -scale-x-100 rtl:scale-x-100`} />
        {title ? <bdi>{title}</bdi> : dict.stories.doors.backToLibrary}
      </Link>
      {title && !room && <h1 className="text-2xl font-semibold sm:text-3xl" lang={content?.lang}><bdi>{title}</bdi></h1>}
      {title && room && <h1 className="sr-only" lang={content?.lang}><bdi>{title}</bdi></h1>}
      {loading && <Spinner label={dict.account.states.loading} />}
      {/* On the class screen no button leads to the passes (for grown-ups, outside classroom mode). */}
      {error === 'locked' && (room
        ? <Notice title={dict.stories.doors.lockedTitle}><p>{dict.stories.classroom.lockedLead}</p></Notice>
        : <Notice title={dict.stories.doors.lockedTitle} action={<ButtonLink to={localPath(lang, 'plans')}>{dict.commerce.access.seePasses}</ButtonLink>}><p>{dict.stories.doors.lockedLead}</p></Notice>)}
      {error && error !== 'locked' && <Notice tone="error" action={<Button onClick={reload}>{dict.account.errors.retry}</Button>}>{errorText(dict, error)}</Notice>}
      {/* No film file yet: no player (it would only show an error) and no dead end: one warm card, then the two
          things the family can do now, as big pictures (panel 9 Dec, finding 3). */}
      {content && !content.film?.videoUrl && (
        <div className="flex flex-col gap-4" data-testid="film-not-ready">
          <ComingSoon doors={[{ picture: DoorWatch, word: dict.stories.doors.watch, testId: 'door-watch', tint: '#f3dfe6' }]} lead={dict.stories.film.notReady} />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { to: `${localPath(lang, `app/story/${id}`)}read`, Picture: DoorRead, word: dict.stories.doors.read, hint: dict.stories.doors.readHint, tint: '#f6e7c8' },
              ...(content.activity ? [{ to: `${localPath(lang, `app/story/${id}`)}do`, Picture: DoorDo, word: dict.stories.doors.do, hint: dict.stories.doors.doHint, tint: '#e2eed8' }] : []),
            ].map(({ to, Picture, word, hint, tint }) => (
              <li key={to}>
                <Link to={to} className="flex h-full min-h-48 flex-col items-center justify-center gap-2 rounded-card bg-surface p-4 text-center shadow-soft active:scale-[0.98] motion-reduce:active:scale-100">
                  <span className="grid size-24 place-items-center rounded-full" style={{ background: tint }}><Picture className="size-16" style={{ ['--door-tint' as string]: '#fffdf8' }} /></span>
                  <span className="text-2xl font-semibold">{word}</span>
                  <span className="text-ink-muted">{hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {content?.film?.videoUrl && (
        <Film film={content.film} title={title} lang={content.film.captionsLang} memoryKey={`storytime.film.${active?.id ?? 'account'}.${id}`}
          captions={prefs.captions} onCaptions={onCaptions} onWatched={onWatched} autoStart
          savedAt={progress.byStory[id]?.filmPositionS ?? null} onPosition={active ? onPosition : undefined} />
      )}
    </div>
  )
}
