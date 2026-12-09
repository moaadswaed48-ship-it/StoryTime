import { describe, expect, it } from 'vitest'
import { readContentStories } from '@/data/local/content'
import { buildCatalogue } from '@/data/local/server'
import { TRIAL_PICKS } from '@/data/local/trial-picks'

/**
 * Panel 9 Dec, finding 1: the test stories ("Sample …") never reach the customer library. With the flag off (the
 * preview and launch builds, vite.config.ts `__SAMPLE_STORIES__`) the catalogue holds the 45 real stories only, each
 * age group 15, and every group still has its three trial picks.
 */
describe('test stories behind the flag', () => {
  it('off: only the real stories, 15 per age group, trial picks intact', () => {
    const stories = readContentStories(false)
    expect(stories.some((c) => c.isSample || c.folder.startsWith('sample-'))).toBe(false)
    const rows = buildCatalogue(stories, TRIAL_PICKS, false)
    expect(rows.some((r) => r.id.includes('sample'))).toBe(false)
    expect(rows.filter((r) => r.status === 'published')).toHaveLength(45)
    for (const g of ['2-3', '4-5', '6-8'] as const) {
      const inGroup = rows.filter((r) => r.groups.some((x) => x.group === g))
      expect(inGroup).toHaveLength(15)
      expect(inGroup.filter((r) => r.groups.find((x) => x.group === g)!.trial).map((r) => r.id)).toEqual(expect.arrayContaining([...TRIAL_PICKS[g]]))
    }
  })
  it('on (the tests\' builds): the samples are there for the tests that need them', () => {
    const rows = buildCatalogue(readContentStories(true), TRIAL_PICKS, true)
    expect(rows.some((r) => r.id === 'sample-b')).toBe(true)
    expect(rows.some((r) => r.id.startsWith('story-sample-'))).toBe(true)
  })
})
