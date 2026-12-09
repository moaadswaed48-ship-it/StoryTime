import { describe, expect, it } from 'vitest'
import { DB_KEY, memoryKv } from '@/data/local/server'
import { OwnerError } from '@/features/owner/data/api'
import { memoryBlobs } from '@/features/owner/data/blobs'
import { LocalOwnerApi, LocalOwnerServer } from '@/features/owner/data/local'

/**
 * Panel 9 Dec, finding 15: on the hidden preview the demo account may open the owner's area to look at his tools,
 * and every change is refused. Any other parent is still refused outright.
 */
const DEMO = 'demo-1'
const PARENT = 'parent-1'
function setup() {
  const kv = memoryKv()
  const t = new Date().toISOString()
  kv.set(DB_KEY, JSON.stringify({ version: 1, users: [{ id: DEMO, email: 'd@x.test', createdAt: t }, { id: PARENT, email: 'p@x.test', createdAt: t }], profiles: { [DEMO]: { role: 'parent' }, [PARENT]: { role: 'parent' } } }))
  const server = new LocalOwnerServer(kv, memoryBlobs(), DEMO)
  const as = (uid: string) => new LocalOwnerApi(server, async () => uid, 0, DEMO)
  return { as }
}
const codeOf = async (p: Promise<unknown>) => p.then(() => null, (e) => (e as OwnerError).code)

describe('the preview demo owner', () => {
  it('reads every list', async () => {
    const api = setup().as(DEMO)
    await expect(api.listStories()).resolves.toBeInstanceOf(Array)
    await expect(api.listPrices()).resolves.toBeInstanceOf(Array)
    await expect(api.dashboard()).resolves.toBeTruthy()
    await expect(api.listMessages()).resolves.toBeTruthy()
    await expect(api.listRefunds()).resolves.toBeTruthy()
  })
  it('changes nothing', async () => {
    const api = setup().as(DEMO)
    expect(await codeOf(api.createStory())).toBe('demo_read_only')
    expect(await codeOf(api.setPrice('4-5', 1, 1000))).toBe('demo_read_only')
    expect(await codeOf(api.setMessageHandled('x', true))).toBe('demo_read_only')
    expect((await api.listStories()).length).toBe((await setup().as(DEMO).listStories()).length)
  })
  it('another parent is still refused', async () => {
    expect(await codeOf(setup().as(PARENT).listStories())).toBe('not_owner')
  })
})
