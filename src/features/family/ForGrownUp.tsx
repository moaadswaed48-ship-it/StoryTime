import { useId, useState, type ElementType } from 'react'
import { dirOf, type Lang } from '@/i18n/config'

/** The note's sentences: split after a full stop, question or exclamation mark (Arabic ؟ too). */
export function sentencesOf(text: string): string[] {
  return text.split(/(?<=[.!?؟。])\s+/).map((x) => x.trim()).filter(Boolean)
}

/**
 * "For the grown-up": easy to scan (panel 9 Dec, finding 8). The first two sentences are the gist; the rest follow
 * as short separate lines behind "Read more" (a real button, never hover), so a parent sees the point at a glance.
 * A short note shows whole. The words are the activity's own, only set out differently.
 */
export function ForGrownUp({ title, text, lang, more, less, H }: { title: string; text: string; lang: Lang; more: string; less: string; H: ElementType }) {
  const parts = sentencesOf(text)
  const gist = parts.slice(0, 2)
  const rest = parts.slice(2)
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <section className="flex flex-col gap-3 rounded-card bg-surface p-5 shadow-soft sm:p-6" data-testid="activity-for-adult">
      <H className="text-xl font-semibold">{title}</H>
      <p className="max-w-prose text-lg leading-relaxed" lang={lang} dir={dirOf(lang)}>{gist.join(' ')}</p>
      {!!rest.length && (
        <>
          <ul id={id} hidden={!open} className="flex max-w-prose list-disc flex-col gap-2 ps-6 leading-relaxed marker:text-sun print:!flex" lang={lang} dir={dirOf(lang)} data-testid="activity-for-adult-more">
            {rest.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} data-no-print
            className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full px-1 font-medium underline underline-offset-4">
            {open ? less : more}
          </button>
        </>
      )}
    </section>
  )
}
