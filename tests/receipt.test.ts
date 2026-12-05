import { describe, expect, it } from 'vitest'
import { orderRef, orderRefMatches } from '../src/data/rules'

/** The order number on the purchase slip (5 Dec 2026) is "ST-" and the first 8 characters of the order id. */
describe('order number on the purchase slip', () => {
  const id = '3f2a1b9c-0d4e-4f5a-8b6c-7d8e9f0a1b2c'
  it('is ST- and the first 8 characters, in capitals', () => expect(orderRef(id)).toBe('ST-3F2A1B9C'))
  it('is still recognised when typed on the cancellation form', () => {
    expect(orderRefMatches(orderRef(id), id)).toBe(true)
    expect(orderRefMatches(orderRef(id).toLowerCase(), id)).toBe(true)
    expect(orderRefMatches(orderRef('ee2a1b9c-0d4e-4f5a-8b6c-7d8e9f0a1b2c'), id)).toBe(false)
  })
})
