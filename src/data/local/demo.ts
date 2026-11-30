import type { AgeGroup, Iso } from '../types'
import { DEMO_EMAIL } from '../demo-login'
import { addMonths } from '../rules'
import type { LocalDb } from './server'

/**
 * The preview's shared account (src/data/demo-login.ts), added to this browser's test-mode database when it has
 * none: a confirmed, onboarded parent with one child profile and an active 12-month pass for every age group.
 * Fixed ids, so it is the same account on every read until it is first saved. The password is stored the way
 * sign-up stores one: SHA-256 of `${salt}:${password}`, here with a fixed salt (scripts/demo/hash.mjs prints it).
 */
export const DEMO_USER_ID = '00000000-0000-4000-8000-00000000de01'
export const DEMO_LEARNER_ID = '00000000-0000-4000-8000-00000000de02'
const SALT = 'storytime-demo-preview-salt'
const HASH = '022d23b429d7db991d8505d6dee611fac9b6c1a561569eb2ba3991689d96e235'
const GROUPS: AgeGroup[] = ['2-3', '4-5', '6-8']

/** Adds the demo account if no account has its address. Returns whether it added it. */
export function seedDemoAccount(db: LocalDb, now: Iso): boolean {
  if (db.users.some((u) => u.email === DEMO_EMAIL || u.id === DEMO_USER_ID)) return false
  const startsAt = new Date(new Date(now).getTime() - 60_000).toISOString()
  const endsAt = addMonths(now, 12)
  db.users.push({ id: DEMO_USER_ID, email: DEMO_EMAIL, salt: SALT, hash: HASH, confirmedAt: now, createdAt: now })
  db.profiles[DEMO_USER_ID] = { role: 'parent', language: 'en', storyLanguage: null, onboardedAt: now, createdAt: now }
  db.learners.push({ id: DEMO_LEARNER_ID, accountId: DEMO_USER_ID, kind: 'child', name: 'Reader', ageGroup: '4-5', createdAt: now })
  for (const g of GROUPS) {
    db.passes.push({ id: `00000000-0000-4000-8000-00000000d${g.replace('-', '')}0`, accountId: DEMO_USER_ID, orderId: null, ageGroup: g, months: 12, startsAt, endsAt, status: 'active', cancelledAt: null })
  }
  return true
}
