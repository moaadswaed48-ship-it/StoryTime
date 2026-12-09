import type { Lang } from './config'
import type { Dict } from './schema'

/** One chunk per language: a visitor downloads only the language they read. */
const loaders: Record<Lang, () => Promise<{ default: Dict }>> = {
  ar: () => import('./ar/index.ts'),
  he: () => import('./he/index.ts'),
  en: () => import('./en/index.ts'),
  da: () => import('./da/index.ts'),
}

const cache = new Map<Lang, Promise<Dict>>()
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * The language's words. A file the host answers with an error (GitHub Pages sometimes sends a 503 once) is asked for
 * twice more, after a short pause; a load that still fails is not kept, so the page's "Try again" starts afresh
 * (panel 9 Dec, finding 22).
 */
export function loadDict(lang: Lang): Promise<Dict> {
  let p = cache.get(lang)
  if (!p) {
    const attempt = (left: number): Promise<Dict> =>
      loaders[lang]().then((m) => m.default, (e: unknown) => (left > 0 ? wait(700).then(() => attempt(left - 1)) : Promise.reject(e)))
    p = attempt(2)
    p.catch(() => cache.delete(lang))
    cache.set(lang, p)
  }
  return p
}
