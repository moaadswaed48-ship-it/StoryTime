import { backendKind, getApi } from '@/data'
import type { OwnerApi } from './api'

/**
 * The owner's data layer, on the same backend as the rest of the site (src/data/index.ts). Loaded only by the
 * owner's area, as its own chunk. A launch build has no test-mode owner backend (`__TEST_BACKEND__`, vite.config.ts).
 */
let api: Promise<OwnerApi> | null = null
export function getOwnerApi(): Promise<OwnerApi> {
  if (!api) {
    api = backendKind === 'supabase'
      ? Promise.all([getApi(), import('./supabase')]).then(([base, m]) => new m.SupabaseOwnerApi((base as unknown as { sb: ConstructorParameters<typeof m.SupabaseOwnerApi>[0] }).sb))
      : __TEST_BACKEND__
        ? Promise.all([import('./local'), import('./blobs'), import('@/data/local/server'), import('@/data/local/demo')]).then(([m, b, s, d]) => {
            // The hidden preview (`__DEMO_ACCOUNT__`): its demo account may look at the owner's area, read only (panel 9 Dec, 15).
            const demo = __DEMO_ACCOUNT__ ? d.DEMO_USER_ID : null
            return new m.LocalOwnerApi(new m.LocalOwnerServer(s.browserKv(), b.indexedDbBlobs(), demo), async () => (await (await getApi()).getSession())?.userId ?? null, 80, demo)
          })
        : Promise.reject(new Error('The test-mode backend is not part of a launch build.'))
    api.catch(() => void (api = null))
  }
  return api
}

export { OwnerError, ownerCodeOf, type OwnerApi, type OwnerErrorCode } from './api'
export * from './types'
