import { expect, type Page } from '@playwright/test'

/**
 * A stand-in for a real payment company, in this browser only: the built test provider is served with its id changed
 * from "test" and `isTest` off, so the screens behave as they will once a real company is connected (no test badge,
 * and a pass with no price cannot be bought). Nothing in the site's code changes. If the build ever stops containing
 * the text this looks for, the replacement fails loudly instead of quietly testing the test provider.
 */
export async function standInRealProvider(page: Page) {
  let replaced = 0
  await page.route('**/assets/test-provider-*.js', async (route) => {
    const res = await route.fetch()
    const body = await res.text()
    const out = body.replace(/id:(["'`])test\1,isTest:!0/, () => {
      replaced++
      return 'id:`stand-in`,isTest:!1'
    })
    await route.fulfill({ response: res, body: out })
  })
  return { check: () => expect(replaced, 'the stand-in provider replaced the test provider in the served code').toBeGreaterThan(0) }
}
