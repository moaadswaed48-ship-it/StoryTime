/**
 * Every book's own identity while it has no painted cover: a colour and a motif that belong to its story. One
 * system for the shelf, the cover tiles, the storybook page and the pages of a book that has no pictures yet
 * (src/features/reader/TypePage.tsx), so a child knows the book by its sign and its colour everywhere.
 *
 * The motif is chosen from what the story is about (its title and lesson, content/stories/<id>/story.json), never
 * from one story's look for the whole site (project rule 2). A story not listed here (a test story, a new one) gets
 * a colour and a motif from its id, the same on every device.
 */
import { hashString } from '@/lib/seeded'
import type { Emblem } from './types'

/** The cast's own colours (src/cast/cast.ts, approved 30 Nov): Sami, Lulu, Noor, Adam, Sari, Maya, Omar, Layla, Hala, Dana. */
export const CAST_COLOURS = ['#f0b63c', '#e8705a', '#3f9a8f', '#5a79c4', '#d4a03a', '#7b3a5e', '#4f8a5c', '#5f9a8c', '#c25a36', '#e48a9e'] as const
const FALLBACK_EMBLEMS: Emblem[] = ['sun', 'moon', 'drop', 'flower', 'seed', 'rainbow', 'shell', 'book', 'lantern', 'starfish', 'olive', 'clock']

/** id: [motif, index into CAST_COLOURS]. */
const CHOSEN: Record<string, [Emblem, number]> = {
  // Ages 2 to 3
  a01: ['star', 0], // One, Two, Three, Wheee!
  a02: ['bird', 3], // The Sparrow's Warm Nest
  a03: ['heart', 9], // Thank You, Mama
  a04: ['flower', 1], // Slow, Slow, Together (the red flowers on the hill)
  a05: ['sun', 4], // Little Camel Shakes the Sand
  a06: ['moon', 5], // Little Hippo's Big Yawn (bedtime)
  a07: ['cloud', 7], // Boom, Says the Sky
  a08: ['clock', 2], // After the Nap
  a09: ['flame', 8], // Hot, Hot, Hands Back!
  a10: ['hand', 6], // Soft Hand, Slow Hand
  a11: ['ball', 1], // Round and Round (circles)
  a12: ['drop', 3], // Teddy Needs a Wee Too
  a13: ['shade', 6], // Where Is Little Hedgehog? (in, on, under, behind)
  a14: ['house', 8], // Everything Has a Home
  a15: ['rocket', 5], // My Turn, Your Turn (the shared toy)
  // Ages 4 to 5
  b01: ['star', 5], // Ten Goats Home (the first evening star)
  b02: ['shell', 7], // The Shell That Sings
  b03: ['sun', 0], // The Chalk Sun
  b04: ['bird', 8], // The Clay Bird
  b05: ['olive', 6], // The Basket Moved
  b06: ['hand', 3], // Stand Still, Wave High
  b07: ['snow', 2], // Snow Day
  b08: ['drop', 9], // The Soap Song
  b09: ['kite', 1], // The Kite That Kept Falling
  b10: ['heart', 5], // The Big Brother Song
  b11: ['note', 4], // Drum My Name
  b12: ['ball', 3], // Ball, Box, Tube, Cone
  b13: ['rainbow', 6], // The Yellow-Green Path
  b14: ['lantern', 8], // The Window Seat
  b15: ['seed', 2], // The Seed That Took Its Time
  // Ages 6 to 8
  c01: ['shade', 6], // Ten Pomegranates, Two Baskets (the tree)
  c02: ['rainbow', 9], // The Slow Round
  c03: ['bread', 4], // The Quiet Morning
  c04: ['olive', 2], // Face to Face
  c05: ['fruit', 1], // Oranges for Everyone
  c06: ['note', 5], // One Note at a Time
  c07: ['hand', 8], // The Crossing Leader
  c08: ['wave', 3], // The Ball the Sea Took
  c09: ['rocket', 7], // Next Episode in Five, Four, Three…
  c10: ['bird', 0], // Long-Legs Flies South
  c11: ['clock', 2], // Meet Me at Four
  c12: ['book', 6], // Words and Pictures
  c13: ['cloud', 7], // After the Storm
  c14: ['boat', 0], // Two Ideas, One Raft
  c15: ['drop', 5], // The Bottle That Looked Like Juice
}

export type Motif = { emblem: Emblem; colour: string }

export function motifOf(id: string): Motif {
  const chosen = CHOSEN[id]
  if (chosen) return { emblem: chosen[0], colour: CAST_COLOURS[chosen[1] % CAST_COLOURS.length]! }
  const h = hashString(id)
  return { emblem: FALLBACK_EMBLEMS[(h >>> 4) % FALLBACK_EMBLEMS.length]!, colour: CAST_COLOURS[h % CAST_COLOURS.length]! }
}
