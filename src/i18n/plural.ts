import type { Lang } from './config'
import { num } from './helpers'

/**
 * A phrase with a number in it, in the forms the language needs (panel 9 Dec, finding 10). The forms follow the
 * platform's plural rules (Intl.PluralRules), the same categories CLDR gives each language:
 *   Arabic   one (1) · two (2) · few (3–10: the plural, "10 دقائق") · many (11–99: the singular, "15 دقيقة") · other (100+, 0)
 *   Hebrew   one · two · other           English and Danish   one · other
 * `other` is required; a missing form falls back to it. `{n}` in a form is the number, in Western digits.
 */
export type PluralForms = { other: string; one?: string; two?: string; few?: string; many?: string; zero?: string }

const LOCALE: Record<Lang, string> = { ar: 'ar', he: 'he', en: 'en', da: 'da' }
const rules = new Map<Lang, Intl.PluralRules>()

export function plural(lang: Lang, n: number, forms: PluralForms): string {
  let r = rules.get(lang)
  if (!r) rules.set(lang, (r = new Intl.PluralRules(LOCALE[lang])))
  const form = forms[r.select(n) as keyof PluralForms] ?? forms.other
  return form.replace(/\{n\}/g, num(n))
}
