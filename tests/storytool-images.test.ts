import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, describe, expect, it } from 'vitest'

/**
 * storytool's book-picture rule (docs/story-room/pilots/CHECKS.md §2): a book is either not drawn (every page's
 * `image` is null) or drawn whole (every page names a file in the story's pages/ folder that exists on disk).
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url))
const TOOL_DIR = 'docs/story-room/pilots/tools'
const dir = mkdtempSync(join(tmpdir(), 'storytool-'))
mkdirSync(join(dir, 'pages'))
writeFileSync(join(dir, 'pages', '01.webp'), 'x')
writeFileSync(join(dir, 'pages', '02.webp'), 'x')
afterAll(() => rmSync(dir, { recursive: true, force: true }))

function errors(images: (string | null | undefined)[]): string[] {
  const pages = images.map((image, i) => (image === undefined ? { n: i + 1 } : { n: i + 1, image }))
  const py = [
    'import json, sys',
    'from pathlib import Path',
    `sys.path.insert(0, ${JSON.stringify(TOOL_DIR)})`,
    'import storytool',
    'a = json.loads(sys.stdin.read())',
    'print(json.dumps(storytool.page_image_errors(Path(a["base"]), a["pages"])))',
  ].join('\n')
  const out = execFileSync('python3', ['-c', py], { cwd: ROOT, input: JSON.stringify({ base: dir, pages }), encoding: 'utf8' })
  return JSON.parse(out)
}

describe('storytool: book pictures', () => {
  it('accepts a book with no pictures yet', () => {
    expect(errors([null, null])).toEqual([])
  })
  it('accepts a fully drawn book whose files exist', () => {
    expect(errors(['pages/01.webp', 'pages/02.webp'])).toEqual([])
  })
  it('rejects a missing file', () => {
    expect(errors(['pages/01.webp', 'pages/03.webp']).join()).toMatch(/page 2 image pages\/03\.webp is missing/)
  })
  it('rejects a half-drawn book', () => {
    expect(errors(['pages/01.webp', null]).join()).toMatch(/only 1 of 2 pages are drawn/)
  })
  it('rejects a path outside pages/ and a page with no image field', () => {
    expect(errors(['../b03/pages/01.webp', 'pages/02.webp']).join()).toMatch(/is not a file in pages\//)
    expect(errors([null, undefined]).join()).toMatch(/page 2 has no image field/)
  })
  it('passes on every story in content/stories (exit 0)', () => {
    const r = spawnSync('python3', [`${TOOL_DIR}/storytool.py`, 'check'], { cwd: ROOT, encoding: 'utf8' })
    expect(r.stdout).toContain('## Errors: none')
    expect(r.status).toBe(0)
  })
})
