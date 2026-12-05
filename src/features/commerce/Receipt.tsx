import { Fragment, useId, type ReactNode } from 'react'
import { orderRef } from '@/data/rules'
import type { Order, Pass } from '@/data/types'
import { formatShekels } from '@/i18n/format'
import { useLang } from '@/i18n/use-dict'
import { localPath } from '@/seo/paths'
import { Button, ButtonLink } from '@/ui/controls'
import './receipt.css'

/**
 * The purchase slip (owner's pick 3A, 5 Dec 2026: "make it just a bit more like a receipt, add the price that has
 * been paid, details, make it cool"). A paper slip prints out of a slot after a test payment, and opens again from
 * Settings. Everything on it comes from the order and its pass; what is not true yet is marked: the seller's details
 * and VAT are placeholders until the business is registered, and a test payment says that nothing was charged.
 * It is a purchase confirmation, not a tax receipt. Motion: about 1.2 s, none with reduced motion. No sound: the
 * site's pages have no sound system switched on (src/audio/synth.ts is off until something enables it).
 */
export function Receipt({ order, pass, play = true, onPrint }: { order: Order; pass: Pass | null; play?: boolean; onPrint?: () => void }) {
  const { lang, dict } = useLang()
  const t = dict.commerce.receipt
  const p = dict.commerce.plans
  const headingId = useId()
  const isTest = order.provider === 'test'
  const amount = formatShekels(order.amountAgorot, lang) ?? ''
  const when = order.paidAt ?? order.createdAt
  // Any test payment, or an order made before the price was set, charged nothing: the slip says so next to the amount.
  const testNote = isTest || order.priceWasPlaceholder ? <span className="rcpt__note">{t.testNote}</span> : null
  const money = (text: string) => <span dir="ltr" className="rcpt__mono">{text}</span>

  return (
    <div className={`rcpt ${play ? 'rcpt--play' : ''}`} data-print-root data-testid="receipt">
      <div className="rcpt__printer" aria-hidden="true">
        <span className="rcpt__light" />
        <span className="rcpt__slot" />
      </div>
      <div className="rcpt__out">
        <div className="rcpt__feed">
          <article className="rcpt__paper" aria-labelledby={headingId} aria-roledescription={t.slipLabel}>
            <p className="rcpt__brand" lang="en" dir="ltr">StoryTime</p>
            <h2 id={headingId} className="rcpt__heading">{t.heading}</h2>
            <p className="rcpt__seller" data-testid="receipt-seller">
              {p.sellerTitle}: <span className="rcpt__tag">{p.placeholderBadge}</span>{p.sellerPlaceholder}
            </p>
            <hr className="rcpt__rule" />
            <p className="rcpt__item">{t.itemName}</p>
            <dl className="rcpt__rows">
              <Row label={t.groupLabel}>{ltrDigits(dict.commerce.groups[order.ageGroup])}</Row>
              <Row label={t.lengthLabel}>{ltrDigits(dict.commerce.months[order.months])}</Row>
              {pass && <Row label={t.startsLabel}>{money(slipDate(pass.startsAt))}</Row>}
              {pass && <Row label={t.endsLabel}>{money(slipDate(pass.endsAt))}</Row>}
            </dl>
            <hr className="rcpt__rule" />
            <dl className="rcpt__rows">
              <Row label={t.priceLabel} testId="receipt-price">{money(amount)}{testNote}</Row>
              <Row label={t.vatLabel} testId="receipt-vat">
                <span className="rcpt__tag">{p.placeholderBadge}</span>
                <span className="rcpt__note">{t.vatPlaceholder}</span>
              </Row>
              <Row label={t.totalLabel} className="rcpt__total" testId="receipt-total">{money(amount)}</Row>
            </dl>
            <hr className="rcpt__rule" />
            <dl className="rcpt__rows">
              {isTest && <Row label={t.methodLabel}>{t.testCard}</Row>}
              <Row label={t.refLabel} testId="receipt-ref">{money(orderRef(order.id))}</Row>
              <Row label={t.dateLabel} testId="receipt-date">{money(`${slipDate(when)}  ${slipTime(when)}`)}</Row>
            </dl>
            <p className="rcpt__stars" aria-hidden="true" lang="en" dir="ltr">* * * * * * *</p>
            <div className="rcpt__foot">
              <QrMark seed={order.id} />
              <div>
                <p className="rcpt__thanks">{t.thanks}</p>
                <p className="rcpt__nottax">{t.notTax}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
      <div className="rcpt__actions" data-no-print>
        <Button variant="secondary" onClick={onPrint ?? (() => window.print())} data-testid="receipt-print">{t.print}</Button>
        <ButtonLink to={localPath(lang, 'app/library')}>{dict.commerce.checkout.toLibrary}</ButtonLink>
      </div>
    </div>
  )
}

function Row({ label, children, className = '', testId }: { label: string; children: ReactNode; className?: string; testId?: string }) {
  return (
    <div className={`rcpt__row ${className}`} data-testid={testId}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

const pad = (n: number) => String(n).padStart(2, '0')
/** A receipt-style date, 05.12.2026, in the family's own time zone; the same in every language. */
export const slipDate = (iso: string) => {
  const d = new Date(iso)
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`
}
export const slipTime = (iso: string) => {
  const d = new Date(iso)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/**
 * Keeps number runs such as "4–5" left to right inside an Arabic or Hebrew phrase: an en dash between two numbers
 * would otherwise let a right-to-left line show them as "5–4".
 */
export function ltrDigits(text: string): ReactNode {
  return text.split(/(\d+(?:\s*[–-]\s*\d+)?)/).map((part, i) => (i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : <Fragment key={i}>{part}</Fragment>))
}

/**
 * A small square mark in the style of a QR code, drawn from the order id. Decorative only: it encodes nothing and
 * links nowhere, so screen readers skip it.
 */
function QrMark({ seed }: { seed: string }) {
  const N = 21
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  const next = () => {
    h ^= h << 13
    h >>>= 0
    h ^= h >>> 17
    h ^= h << 5
    h >>>= 0
    return h / 4294967296
  }
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8)
  const cells: string[] = []
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && next() < 0.48) cells.push(`M${x} ${y}h1v1h-1z`)
  const finder = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
  return (
    <svg className="rcpt__qr" viewBox={`-1 -1 ${N + 2} ${N + 2}`} aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      <path fill="currentColor" fillRule="evenodd" d={finder(0, 0) + finder(N - 7, 0) + finder(0, N - 7) + cells.join('')} />
    </svg>
  )
}
