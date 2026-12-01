import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * The owner's decision of 1 Dec 2026: the Arabic voice copy (`speech`, read by the narrator voice) carries FULL
 * tashkil. Rule F0 (docs/story-room/style-ar.md §2.1, README.md) is measured by storytool's ar_full_measure; these
 * tests pin what it accepts and what it rejects, then require 100% on every story.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url))
const TOOL_DIR = 'docs/story-room/pilots/tools'

function measure(lines: string[]): { need: number; have: number; problems: string[] }[] {
  const py = [
    'import json, sys',
    `sys.path.insert(0, ${JSON.stringify(TOOL_DIR)})`,
    'import storytool',
    'print(json.dumps([storytool.ar_full_measure(s) for s in json.loads(sys.stdin.read())]))',
  ].join('\n')
  const out = execFileSync('python3', ['-c', py], { cwd: ROOT, input: JSON.stringify(lines), encoding: 'utf8' })
  return JSON.parse(out)
}

describe('Arabic full marks (rule F0)', () => {
  it('accepts fully marked text and the listed exceptions', () => {
    const ok = [
      'ذَهَبَتْ لِينَا مَعَ جَدَّتِهَا إِلَى السُّوقْ.', // long vowels bare, sun-letter shadda, pausal sukun
      'قَالَتْ لِينَا: «شُكْرًا يَا جَدَّتِي، أَنْتِ لَطِيفَةْ!»', // tanwin fatha on the letter before the alif
      'وَ|عَدَّ أَمِيرْ: «وَاحِدْ، اثْنَانْ، ثَلَاثَةْ…»', // E8: counting aloud takes the pausal form before commas
      'وَ|يَرْتَاحُ الِاثْنَانِ فِي ظِلِّ صَخْرَةْ.', // the lam of al- takes kasra before hamzat al-wasl
      'الْتَفَتَ أَمِيرٌ إِلَى الْبَابْ.', // a form-VIII verb, not the article
      'الصَّدَفَةُ الَّتِي تُغَنِّي', // the relative pronoun; a title ends in a pause
      'وِييي! مَاااءْ.', // E7: stretched sound words
      'ذَهَبُوا إِلَى آخِرِ الطَّرِيقْ.', // the silent alif after the plural و, madda
    ]
    for (const [i, r] of measure(ok).entries()) {
      expect(r.problems, ok[i]).toEqual([])
      expect(r.have, ok[i]).toBe(r.need)
    }
  })

  it('rejects a missing mark, a wrong pausal form and a missing case ending', () => {
    const bad: [string, RegExp][] = [
      ['ذَهَبَتْ لينَا إِلَى السُّوقْ.', /bare ل/],
      ['ذَهَبَتْ إِلَى السُوقْ.', /sun letter س/],
      ['ذَهَبَتْ إِلَى السُّوقِ.', /not pausal/],
      ['رَأَيْتُ شَجَرَةْ كَبِيرَةً.', /ta marbuta with sukun/],
      ['جَلَسَ الْوَلَدْ عَلَى الْكُرْسِيِّ.', /definite word without its case ending/],
      ['خَافَ لَحْظَةً.', /pausal form is ـةْ/],
      ['جَدّتِي هُنَا.', /shadda without its vowel/],
      ['شُكْراً.', /a mark on a plain alif/],
    ]
    const res = measure(bad.map(([s]) => s))
    for (const [i, [s, re]] of bad.entries()) {
      expect(res[i]!.problems.join(' | '), s).toMatch(re)
    }
  })

  it('every story’s voice copy (title, pages, film) is 100% fully marked', () => {
    const r = spawnSync('python3', [`${TOOL_DIR}/storytool.py`, 'fullmarks'], { cwd: ROOT, encoding: 'utf8' })
    expect(r.stdout).toMatch(/^all\s+(\d+)\s+\1\s+100\.0%\s+0$/m)
    expect(r.status, r.stdout.split('\n').filter((l) => l.startsWith('-')).join('\n')).toBe(0)
  })
})
