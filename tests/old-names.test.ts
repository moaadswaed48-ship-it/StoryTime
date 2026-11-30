import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/**
 * Guard for the cast recast (CAST-MAP.md, approved 30 Nov 2026). Before the recast every story had its own child,
 * and those names were replaced by the cast (Lulu, Sari, Maya, Amir, the family) or by named guests. A name left
 * behind in one language (for example מַקְס in c09, or Layla Layla in Danish) is a bug the reader would hear.
 *
 * The old names and their Arabic and Hebrew spellings come from the stories as they were before the recast
 * (`git show 6415cf9:content/stories/<id>/<lang>.json`, the `names` maps). Every string in every language file
 * (title, names, page text and speech, film lines, activity) and every `cast.json` name is checked.
 *
 * Guests the map keeps on purpose are not old names: Sami (A04), Dina (A09), Alex (C05). Adam was A01's child and
 * is now Lulu's friend in A15, so Adam is allowed in A15 only.
 */
type OldName = { en: string; da?: string; ar: string; he: string; allowedIn?: string[] }

const OLD_NAMES: OldName[] = [
  { en: 'Adam', ar: 'آدم', he: 'אָדָם', allowedIn: ['a15'] },
  { en: 'Lina', ar: 'لينا', he: 'לִינָה' },
  { en: 'Yara', da: 'Jara', ar: 'يارا', he: 'יָארָה' },
  { en: 'Elias', ar: 'إلياس', he: 'אֵלִיאָס' },
  { en: 'Ella', ar: 'إيلا', he: 'אֵלָה' },
  { en: 'Daniel', ar: 'دانيال', he: 'דָנִיֵאל' },
  { en: 'Nadia', da: 'Nadja', ar: 'ناديا', he: 'נַדְיָה' },
  { en: 'Rayan', ar: 'ريان', he: 'רַיָאן' },
  { en: 'Rafi', ar: 'رافي', he: 'רָפִי' },
  { en: 'Dalia', ar: 'داليا', he: 'דַלְיָה' },
  { en: 'Nina', ar: 'نينا', he: 'נִינָה' },
  { en: 'Rami', ar: 'رامي', he: 'רָמִי' },
  { en: 'Lara', ar: 'لارا', he: 'לָארָה' },
  { en: 'Yasmin', da: 'Jasmin', ar: 'ياسمين', he: 'יַסְמִין' },
  { en: 'Karam', ar: 'كرم', he: 'כֶרֶם' },
  { en: 'Yousef', da: 'Josef', ar: 'يوسف', he: 'יוֹסֵף' },
  { en: 'Alma', ar: 'ألما', he: 'אַלְמָה' },
  { en: 'Tamir', ar: 'تامر', he: 'תָמִיר' },
  { en: 'Rita', ar: 'ريتا', he: 'רִיטָה' },
  { en: 'Zaki', ar: 'زكي', he: 'זַכִי' },
  { en: 'Tala', ar: 'تالا', he: 'טָלָה' },
  { en: 'Dana', ar: 'دانا', he: 'דָנָה' },
  { en: 'Ilan', ar: 'إيلان', he: 'אִילָן' },
  { en: 'Amin', ar: 'أمين', he: 'אָמִין' },
  { en: 'Noor', ar: 'نور', he: 'נוּר' },
  { en: 'Sofia', ar: 'صوفيا', he: 'סוֹפְיָה' },
  { en: 'Liam', ar: 'ليام', he: 'לִיאַם' },
  { en: 'Mira', ar: 'ميرا', he: 'מִירָה' },
  { en: 'Adrian', ar: 'أدريان', he: 'אַדְרִיאָן' },
  { en: 'Emil', ar: 'إميل', he: 'אֶמִיל' },
  { en: 'Leo', ar: 'ليو', he: 'לֵאוֹ' },
  { en: 'Julia', ar: 'جوليا', he: 'יוּלְיָה' },
  { en: 'Lily', ar: 'ليلي', he: 'לִילִי' },
  { en: 'Noah', ar: 'نوح', he: 'נֹחַ' },
  { en: 'Miriam', da: 'Mirjam', ar: 'مريم', he: 'מִרְיָם' },
  { en: 'Max', ar: 'ماكس', he: 'מַקְס' },
  { en: 'Felix', ar: 'فيلكس', he: 'פֶלִיקְס' },
  { en: 'Tamara', ar: 'تمارا', he: 'תָמָרָה' },
  { en: 'Diana', ar: 'ديانا', he: 'דִיאָנָה' },
  { en: 'Celine', ar: 'سيلين', he: 'סֶלִין' },
  { en: 'Rani', ar: 'راني', he: 'רָנִי' },
  { en: 'Rose', ar: 'روز', he: 'רוֹז' },
]

/**
 * Places where an old name's letters are an ordinary word, checked by hand (story, language, the old name in English,
 * and why). Keep this list short and give the reason.
 */
const KNOWN_WORDS: { story: string; lang: 'ar' | 'he' | 'en' | 'da'; name: string; why: string }[] = [
  { story: 'b10', lang: 'ar', name: 'Lina', why: 'لَيِّنًا, "soft", in the activity notes' },
]

const ROOT = new URL('../content/stories/', import.meta.url)
const STORIES = readdirSync(ROOT).filter((d) => /^[abc]\d\d$/.test(d)).sort()
const LANGS = ['ar', 'he', 'en', 'da'] as const
type Lang = (typeof LANGS)[number]

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out))
  return out
}

// Arabic: compare letters only (vowel marks, shadda, sukun, superscript alef, tatweel removed); a word may carry one
// or two one-letter prefixes (و ف ب ل ك).
const arPlain = (s: string) => s.normalize('NFC').replace(/[ً-ْٰـ]/g, '')
// Hebrew: compare with vowels but without dagesh (a prefix removes it: וְתָמִיר), stress, vocal-shva or meteg marks,
// and with kamatz katan read as kamatz. Unpointed text (adult notes) is compared by letters, below.
const hePointed = (s: string) =>
  s.normalize('NFD').replace(/[ּֽֿ֫]/g, '').replace(/ׇ/g, 'ָ').normalize('NFC')
const heLetters = (s: string) => s.normalize('NFD').replace(/[֑-ׇ]/g, '')
const HE_POINTS = /[֑-ׇ]/

function escape(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matcher(lang: Lang, n: OldName): ((text: string) => boolean) | null {
  if (lang === 'en' || lang === 'da') {
    const name = lang === 'da' ? (n.da ?? n.en) : n.en
    const re = new RegExp(`(?<!\\p{L})${escape(name)}s?(?!\\p{L})`, 'u')
    return (t) => re.test(t)
  }
  if (lang === 'ar') {
    const name = arPlain(n.ar)
    const re = new RegExp(`(?<![\\p{L}])(?:[وفبلك]{0,2})${escape(name)}(?![\\p{L}])`, 'u')
    return (t) => re.test(arPlain(t))
  }
  const pointed = hePointed(n.he)
  const letters = heLetters(n.he)
  // One-letter prefixes before a name: ו ב ל כ with any vowel, and שֶׁ הַ מֵ (שְׁ before a vowel letter is more often
  // part of a word, such as שְׁאֵלָה "question").
  const prefix = '(?:[ובלכ][\\u05B0-\\u05C2]*|ש(?=[\\u05B0-\\u05C2]*\\u05B6)[\\u05B0-\\u05C2]*|ה\\u05B7|מ\\u05B5){0,3}'
  const rePointed = new RegExp(`(?<![\\u05D0-\\u05EA\\u0591-\\u05C7])${prefix}${escape(pointed)}(?![\\u05D0-\\u05EA\\u0591-\\u05C7])`, 'u')
  const reLetters = new RegExp(`(?<![\\u05D0-\\u05EA])${escape(letters)}(?![\\u05D0-\\u05EA])`, 'u')
  // Unpointed adult text is checked only for names that are not also everyday words without points.
  const letterCheck = !['אדם', 'אלה', 'אילן', 'נח', 'כרם', 'טלה', 'אמין', 'דנה', 'לינה', 'נור', 'רמי', 'מירה', 'מרים'].includes(letters)
  return (t) => (HE_POINTS.test(t) ? rePointed.test(hePointed(t)) : letterCheck && reLetters.test(t))
}

describe('no old names left after the cast recast', () => {
  for (const story of STORIES) {
    it(`${story}: every language file and the cast names`, () => {
      const cast = JSON.parse(readFileSync(new URL(`${story}/cast.json`, ROOT), 'utf8')) as {
        name?: Record<string, string>
      }[]
      const found: string[] = []
      for (const lang of LANGS) {
        const file = JSON.parse(readFileSync(new URL(`${story}/${lang}.json`, ROOT), 'utf8'))
        const texts = [...strings(file), ...cast.map((c) => c.name?.[lang] ?? '')]
        for (const n of OLD_NAMES) {
          if (n.allowedIn?.includes(story)) continue
          if (KNOWN_WORDS.some((k) => k.story === story && k.lang === lang && k.name === n.en)) continue
          const hit = matcher(lang, n)
          const t = hit && texts.find((s) => hit(s))
          if (t) found.push(`${lang} ${n.en}: …${t.slice(0, 80)}…`)
        }
      }
      expect(found).toEqual([])
    })
  }
})
