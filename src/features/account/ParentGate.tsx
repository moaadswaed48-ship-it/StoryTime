import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { useLang } from '@/i18n/use-dict'
import { Button, Notice, TextField } from '@/ui/controls'

const KEY = 'storytime.gate.passedAt'
const VALID_MS = 10 * 60_000

function passedRecently(): boolean {
  try {
    const t = Number(sessionStorage.getItem(KEY) ?? 0)
    return Date.now() - t < VALID_MS
  } catch {
    return false
  }
}

/** Digits typed on an Arabic or Persian keyboard (٠-٩, ۰-۹) count as the same numbers. */
export function westernDigits(s: string): string {
  return s.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x660)).replace(/[\u06f0-\u06f9]/g, (c) => String(c.charCodeAt(0) - 0x6f0))
}

/** A birth year that makes the person 18 to 110 years old this year. */
export function isGrownUpYear(typed: string, now = new Date()): boolean {
  typed = westernDigits(typed)
  if (!/^\d{4}$/.test(typed)) return false
  const age = now.getFullYear() - Number(typed)
  return age >= 18 && age <= 110
}

/**
 * The grown-up check (product checklist 17; panel 9 Dec, finding 11): before settings and before buying, the same on
 * every path. "Type the year you were born": easy for any adult on a phone, out of reach for a 5-year-old (who cannot
 * yet write a four-digit year that makes someone 18 or older). Typed as digits, so it works the same in all four
 * languages. Nothing is stored but the moment it was passed, which holds for 10 minutes in this tab.
 */
export function ParentGate({ children, inline }: { children: ReactNode; inline?: boolean }) {
  const { dict } = useLang()
  const t = dict.account.gate
  const navigate = useNavigate()
  const [ok, setOk] = useState<boolean | null>(null)
  const [answer, setAnswer] = useState('')
  const [wrong, setWrong] = useState(false)
  const headingId = useId()

  useEffect(() => setOk(passedRecently()), [])

  if (ok === null) return null
  if (ok) return <>{children}</>

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (isGrownUpYear(answer.trim())) {
      try { sessionStorage.setItem(KEY, String(Date.now())) } catch { /* a private tab: the gate simply asks again next time */ }
      setOk(true)
    } else {
      setWrong(true)
      setAnswer('')
    }
  }

  return (
    <section aria-labelledby={headingId} className={`flex w-full max-w-md flex-col gap-5 ${inline ? '' : 'mx-auto py-6'}`} data-testid="parent-gate">
      {inline ? <h3 id={headingId} className="text-lg font-semibold">{t.title}</h3> : <h1 id={headingId} className="text-3xl font-semibold">{t.title}</h1>}
      <p className="text-ink-muted">{t.lead}</p>
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <TextField
          label={t.question}
          hint={t.answer}
          inputMode="numeric"
          autoComplete="off"
          dir="ltr"
          maxLength={4}
          value={answer}
          onChange={(e) => setAnswer(westernDigits(e.target.value).replace(/[^\d]/g, '').slice(0, 4))}
          required
          data-testid="gate-answer"
        />
        {wrong && <Notice tone="warning">{t.wrong}</Notice>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit">{t.submit}</Button>
          {!inline && <Button variant="secondary" onClick={() => navigate(-1)}>{t.back}</Button>}
        </div>
      </form>
    </section>
  )
}
