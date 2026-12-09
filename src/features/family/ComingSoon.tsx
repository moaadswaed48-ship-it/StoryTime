import type { ComponentType, ReactNode, SVGProps } from 'react'
import { useLang } from '@/i18n/use-dict'

/** One door of a storybook page (src/routes/app/story.tsx). */
export type DoorProps = {
  picture: ComponentType<SVGProps<SVGSVGElement>>
  word: string
  hint: string
  /** null: the door cannot open (no activity), or it is locked on the class screen. */
  to: string | null
  locked: boolean
  note?: string
  testId: string
  tint: string
}

/**
 * One warm card for the parts of a story still being made (the voice, the film): their pictures, softened, their
 * names, and one sentence that sends the family to what they can do now. Shown once per story, never as dead doors.
 */
export function ComingSoon({ doors, lead, children }: { doors: Pick<DoorProps, 'picture' | 'word' | 'testId' | 'tint'>[]; lead: string; children?: ReactNode }) {
  const { dict } = useLang()
  const t = dict.stories.doors
  return (
    <section className="mt-4 flex flex-col gap-4 rounded-card bg-cream p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6" data-testid="coming-soon">
      <ul className="flex shrink-0 gap-3">
        {doors.map(({ picture: Picture, word, testId, tint }) => (
          <li key={testId} data-testid={testId} data-state="unavailable" className="flex flex-col items-center gap-1.5">
            <span className="grid size-16 place-items-center rounded-full opacity-80" style={{ background: tint }}>
              <Picture className="size-11" style={{ ['--door-tint' as string]: '#fffdf8' }} />
            </span>
            <span className="text-sm font-medium">{word}</span>
            <span className="sr-only">{testId === 'door-listen' ? t.noRecording : t.noFilm}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-1">
        <p className="text-lg font-semibold">{t.soonTitle}</p>
        <p className="text-ink-muted">{lead}</p>
        {children}
      </div>
    </section>
  )
}
