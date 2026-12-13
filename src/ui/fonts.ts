import type { Lang } from '@/i18n/config'

/**
 * The site's type family (12 Dec 2026), self-hosted through @fontsource (imported in src/app.css): Literata for
 * English and Danish, Noto Serif Hebrew for Hebrew, Noto Naskh Arabic for Arabic (owner's choice, 4 Dec 2026).
 * Keep in step with `--font-sans`, `--font-hebrew` and `--font-arabic` in src/app.css; code that paints text on a
 * canvas (the book reader) cannot read a CSS variable that may not apply to it, so it uses these.
 */
const STAND_INS = "'Literata Fallback Georgia', 'Literata Fallback Noto', 'Literata Fallback Times', Georgia, 'Times New Roman', serif"
export const LATIN_FONT = `'Literata', 'Noto Serif Hebrew', 'Noto Naskh Arabic', ${STAND_INS}`
export const HEBREW_FONT = `'Noto Serif Hebrew', 'Literata', 'Noto Naskh Arabic', ${STAND_INS}`
/** Latin inside Arabic text (digits, full stops) is one Literata file for every weight: 'Literata Aside' (src/fonts/fonts.css). */
export const ARABIC_FONT = `'Noto Naskh Arabic', 'Literata Aside', 'Noto Serif Hebrew', 'Geeza Pro', ${STAND_INS}`

export const fontFor = (lang: Lang | undefined): string => (lang === 'ar' ? ARABIC_FONT : lang === 'he' ? HEBREW_FONT : LATIN_FONT)

const FACE: Record<Lang, [family: string, sample: string]> = {
  ar: ['Noto Naskh Arabic', 'بت'],
  he: ['Noto Serif Hebrew', 'אב'],
  en: ['Literata', 'ab'],
  da: ['Literata', 'ab'],
}

/** Resolves once the faces the reader paints a book of this language with are loaded (or at once where the font API is missing). */
export function bookFontReady(lang: Lang): Promise<unknown> {
  if (typeof document === 'undefined' || !document.fonts?.load) return Promise.resolve()
  const [family, sample] = FACE[lang]
  // Full stops and digits in Arabic and Hebrew text are Literata's: the measuring must wait for them too.
  const latin = lang === 'ar' ? [document.fonts.load("500 20px 'Literata Aside'", '.1')] : lang === 'he' ? [400, 500, 600].map((w) => document.fonts.load(`${w} 20px 'Literata'`, '.1')) : []
  return Promise.all([...[400, 500, 600].map((w) => document.fonts.load(`${w} 20px '${family}'`, sample)), ...latin]).catch(() => undefined)
}
/** Kept for callers that ask for the Arabic faces by name. */
export const arabicFontReady = () => bookFontReady('ar')
