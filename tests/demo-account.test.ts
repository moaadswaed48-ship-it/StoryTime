import { describe, expect, it } from 'vitest'
import { LocalApi } from '@/data/local'
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/data/demo-login'
import { DEMO_USER_ID } from '@/data/local/demo'
import { DB_KEY, memoryKv } from '@/data/local/server'
import { DataError } from '@/data/errors'

/** The hidden preview's shared demo account (`__DEMO_ACCOUNT__`, on only in scripts/deploy/preview.mjs). */
const codeOf = async (p: Promise<unknown>) => p.then(() => 'ok', (e) => (e instanceof DataError ? e.code : String(e)))

describe('the preview demo account', () => {
  it('flag on: opens signed in as an onboarded parent with one child and a current pass for every age group', async () => {
    const kv = memoryKv()
    const api = new LocalApi(kv, 'http://test/', 0, true)
    expect(await api.getSession()).toEqual({ userId: DEMO_USER_ID, email: DEMO_EMAIL })
    const a = await api.getAccount()
    expect(a).toMatchObject({ email: DEMO_EMAIL, role: 'parent', language: 'en' })
    expect(a.onboardedAt).not.toBeNull()
    expect(await api.listLearners()).toHaveLength(1)
    expect(api.server.hasCurrentPass(DEMO_USER_ID)).toBe(true)
    const data = (await api.exportMyData()) as { passes: { ageGroup: string; status: string; endsAt: string }[] }
    expect(data.passes.map((p) => p.ageGroup).sort()).toEqual(['2-3', '4-5', '6-8'])
    const inEleven = Date.now() + 330 * 86_400_000
    for (const p of data.passes) expect(p.status === 'active' && new Date(p.endsAt).getTime() > inEleven).toBe(true)
    // Every story opens: one of each age group.
    const stories = await api.listStories('en')
    for (const g of ['2-3', '4-5', '6-8'] as const) {
      const s = stories.find((x) => x.ageGroups.includes(g) && !x.isSample)!
      expect(await codeOf(api.getStoryContent(s.id, 'en'))).toBe('ok')
    }
    // The password works through the ordinary sign-in check, and a wrong one is still refused.
    await api.signOut()
    expect(await codeOf(api.signIn(DEMO_EMAIL, 'wrong password'))).toBe('wrong_credentials')
    expect(await codeOf(api.signIn(DEMO_EMAIL, DEMO_PASSWORD))).toBe('ok')
    // Seeded once: saved and read again, still one demo account.
    const saved = JSON.parse(kv.get(DB_KEY)!) as { users: { email: string }[] }
    expect(saved.users.filter((u) => u.email === DEMO_EMAIL)).toHaveLength(1)
    expect(await codeOf(api.signIn(DEMO_EMAIL, DEMO_PASSWORD))).toBe('ok')
    expect((JSON.parse(kv.get(DB_KEY)!) as { users: unknown[] }).users).toHaveLength(1)
  })

  it('flag off (every test and launch build): no demo account and no automatic session', async () => {
    const api = new LocalApi(memoryKv(), 'http://test/', 0)
    expect(__DEMO_ACCOUNT__).toBe(false)
    expect(await api.getSession()).toBeNull()
    expect(await codeOf(api.signIn(DEMO_EMAIL, DEMO_PASSWORD))).toBe('wrong_credentials')
    expect(api.server.userExists(DEMO_USER_ID)).toBe(false)
  })
})
