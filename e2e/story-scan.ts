// Scans of built files for story text and story media (hard rule 6), shared by e2e/launch-build.spec.ts (the launch
// build) and e2e/stage4b1.spec.ts (proof that the scan is not blind, on the test-mode build). Moved here 12 Dec 2026.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Hard rule 6 (review 26 Nov, finding 2): a launch build (Supabase configured) publishes no story words in ANY file,
 * scripts included, and does not carry the test-mode backend at all. Every string of 20 characters or more in the
 * stories' language files (pages, film words, activities) and in the author's story is looked for in every file the
 * build writes, with JavaScript's \u escapes decoded first. The one excerpt the plan allows in public (page 5 of A04,
 * on the landing page) and any line contained in it are not looked for.
 */
export function storyLines(): string[] {
  const out = new Set<string>()
  const allowed: Record<string, string> = {}
  const stories = 'content/stories'
  const strings = (v: unknown, acc: string[]) => {
    if (typeof v === 'string') acc.push(v)
    else if (Array.isArray(v)) v.forEach((x) => strings(x, acc))
    else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, acc))
    return acc
  }
  for (const id of readdirSync(stories)) {
    for (const lang of ['ar', 'he', 'en', 'da']) {
      let j: { title?: string; names?: unknown; pages?: { text: string }[] }
      try {
        j = JSON.parse(readFileSync(`${stories}/${id}/${lang}.json`, 'utf8'))
      } catch {
        continue // a folder still being written
      }
      if (id === 'a04') allowed[lang] = j.pages?.[4]?.text ?? ''
      const { title: _t, names: _n, ...rest } = j
      for (const s of strings(rest, [])) if (s.trim().length >= 20) out.add(s.trim())
    }
  }
  // The author's story (content/author/*.ts): every quoted string of 20 characters or more.
  for (const f of readdirSync('content/author')) {
    const src = readFileSync(`content/author/${f}`, 'utf8')
    for (const m of src.matchAll(/'((?:[^'\\\n]|\\.){20,})'|"((?:[^"\\\n]|\\.){20,})"/g)) out.add((m[1] ?? m[2])!.replace(/\\(.)/g, '$1'))
  }
  const excerpts = Object.values(allowed)
  return [...out].filter((s) => !excerpts.some((e) => e.includes(s)))
}

export function builtFiles(root: string): { path: string; text: string }[] {
  const files: { path: string; text: string }[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (!/\.(webp|png|jpe?g|gif|ico|mp3|m4a|mp4|webm|woff2?|ttf|glb|wasm)$/i.test(p)) {
        const raw = readFileSync(p, 'utf8')
        const text = raw.replace(/\\u\{([0-9a-fA-F]+)\}|\\u([0-9a-fA-F]{4})/g, (_, a: string | undefined, b: string | undefined) => String.fromCodePoint(parseInt(a ?? b!, 16)))
        files.push({ path: p, text })
      }
    }
  }
  walk(root)
  return files
}

/** Hash of every story picture, recording and film in content/stories (pages, cover, audio, film, activity). */
export function storyMediaHashes(): Map<string, string> {
  const out = new Map<string, string>()
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(webp|png|jpe?g|svg|mp3|m4a|mp4|webm)$/i.test(p)) out.set(createHash('sha256').update(readFileSync(p)).digest('hex'), p)
    }
  }
  walk('content/stories')
  return out
}

/** Built files whose bytes are a story's media file (rule 6: story pictures never ship in a launch build). */
export function mediaHits(root: string, media: Map<string, string>): string[] {
  const found: string[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else {
        const src = media.get(createHash('sha256').update(readFileSync(p)).digest('hex'))
        if (src) found.push(`${p.split(/[\\/]/).slice(-2).join('/')} = ${src}`)
      }
    }
  }
  walk(root)
  return found
}

export const hits = (files: { path: string; text: string }[], lines: string[]) =>
  lines.flatMap((l) => files.filter((f) => f.text.includes(l)).map((f) => `${f.path.split(/[\\/]/).slice(-2).join('/')}: ${l.slice(0, 50)}`))

