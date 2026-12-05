import { useId, useState, type ReactNode } from 'react'
import { Ranges } from './Faq'

/** The turning arrow of a tap-to-open row: points down when closed, up when open (CSS turns it). */
function Chevron() {
  return (
    <span aria-hidden="true" className="lp-fold__chev">
      <svg viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  )
}

/**
 * The opening panel under a tap-to-open row. The words are always in the HTML (search, the pre-rendered page); while
 * closed the panel is `inert`, so Tab and screen readers skip it. Height eases open in about 250 ms (CSS grid rows);
 * with reduced motion it simply appears (landing.css).
 */
function Panel({ id, open, labelledBy, region = true, children }: { id: string; open: boolean; labelledBy: string; region?: boolean; children: ReactNode }) {
  return (
    <div id={id} role={region ? 'region' : undefined} aria-labelledby={region ? labelledBy : undefined} className="lp-fold__panel" data-open={open || undefined} inert={!open}>
      <div className="lp-fold__inner">{children}</div>
    </div>
  )
}

/**
 * A landing section that opens with a tap (owner's choice B, 5 Dec 2026: a shorter page, nothing removed). The heading
 * row is one big button (at least 44 px) with `aria-expanded`; `peek` stays visible while closed, so the part says what
 * it holds before anyone opens it. Enter and Space work, as on any button. Logical CSS only, so it mirrors in Arabic and
 * Hebrew.
 */
export function FoldSection({ title, peek, className = '', testId, children }: { title: string; peek: ReactNode; className?: string; testId?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <section aria-labelledby={`${id}-t`} className={`lp-fold ${className}`} data-testid={testId}>
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-fold__h" data-reveal>
          <button type="button" id={`${id}-t`} className="lp-fold__btn" aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen((o) => !o)}>
            <span>{title}</span>
            <Chevron />
          </button>
        </h2>
        <div className="lp-fold__peek" data-reveal>{peek}</div>
        <Panel id={`${id}-p`} open={open} labelledBy={`${id}-t`}>{children}</Panel>
      </div>
    </section>
  )
}

/**
 * The questions and answers as tap-to-open rows, one answer open at a time (opening one closes the other); every
 * question stays reachable by tap and by Tab.
 */
export function Questions({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(-1)
  const id = useId()
  return (
    <ul className="lp-qs">
      {items.map((item, i) => (
        <li key={item.q} className="lp-q">
          <h3 className="lp-q__h">
            <button type="button" id={`${id}-q${i}`} className="lp-q__btn" aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen((o) => (o === i ? -1 : i))}>
              <span>{item.q}</span>
              <Chevron />
            </button>
          </h3>
          <Panel id={`${id}-a${i}`} open={open === i} labelledBy={`${id}-q${i}`} region={false}>
            <p className="lp-q__a"><Ranges text={item.a} /></p>
          </Panel>
        </li>
      ))}
    </ul>
  )
}
