// A04 "Slow, Slow, Together": the film's music, written for studio/scripts/music.mjs (3/4, D major, 66 bpm).
// Our own melody. The bar grid is placed from the film's timing file (docs/film/a04/cues.json): a bar begins exactly
// on the frame where Sami takes Grandpa's hand, so the tune's warm return lands on that picture.
//   node studio/scripts/music.mjs a04 --out=FILE.wav
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CHORDS } from './chords.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const cues = JSON.parse(readFileSync(resolve(HERE, '../../../docs/film/a04/cues.json'), 'utf8'))
const fps = cues.fps
const sec = (f) => (f - 1) / fps
const act = Object.fromEntries(cues.actions.map((a) => [a.id, a.frame]))

const beat = 60 / 66
const BAR = beat * 3
const tTake = sec(act.take_hand)
const start = tTake - 23 * BAR // bar 24 begins on the hand-take
const barAt = (t) => Math.floor((t - start) / BAR) + 1
const tStop = sec(act.stop_dead)
const tLast = sec(act.still_from)
const duration = cues.frames / fps

// the walking tune: four-bar phrases in 3/4. [note, beat, beats, velocity]
const A = [
  { chord: 'D', melody: [['F#4', 1, 1], ['A4', 2, 1], ['A4', 3, 1, 0.85]] },
  { chord: 'G', melody: [['B4', 1, 2], ['A4', 3, 1, 0.8]] },
  { chord: 'A', melody: [['G4', 1, 1], ['E4', 2, 1, 0.85], ['F#4', 3, 1, 0.8]] },
  { chord: 'D', melody: [['D4', 1, 3, 0.9]] },
]
const B = [
  { chord: 'D', melody: [['A4', 1, 1], ['B4', 2, 0.5, 0.8], ['A4', 2.5, 0.5, 0.75], ['F#4', 3, 1, 0.8]] },
  { chord: 'G', melody: [['G4', 1, 1], ['B4', 2, 1, 0.85], ['D5', 3, 1, 0.8]] },
  { chord: 'A7', melody: [['C#5', 1, 1], ['B4', 2, 1, 0.8], ['A4', 3, 1, 0.75]] },
  { chord: 'D', melody: [['D5', 1, 2, 0.9], ['A4', 3, 1, 0.6]] },
]
// "slow, slow, together": three long notes and a resolve (the refrain, after the hands join)
const R = [
  { chord: 'D', melody: [['A4', 1, 1.5, 0.9], ['A4', 2.5, 0.5, 0.6], ['F#4', 3, 1, 0.8]] },
  { chord: 'Bm', melody: [['F#4', 1, 1, 0.85], ['D4', 2, 2, 0.8]] },
  { chord: 'G', melody: [['E4', 1, 1, 0.8], ['G4', 2, 1, 0.85], ['B4', 3, 1, 0.8]] },
  { chord: 'Asus', melody: [['A4', 1, 2, 0.85], ['G4', 3, 0.5, 0.6], ['E4', 3.5, 0.5, 0.6]] },
  { chord: 'D', melody: [['A4', 1, 1.5, 0.9], ['A4', 2.5, 0.5, 0.6], ['F#4', 3, 1, 0.8]] },
  { chord: 'G', melody: [['G4', 1, 1, 0.8], ['B4', 2, 1, 0.8], ['A4', 3, 1, 0.8]] },
  { chord: 'A7', melody: [['E4', 1, 1, 0.75], ['G4', 2, 1, 0.8], ['C#5', 3, 1, 0.8]] },
  { chord: 'D', melody: [['D5', 1, 3, 0.85]] },
]
const RUN = [ // eighth notes: the tune skips while he runs
  { chord: 'D', melody: [['F#4', 1, 0.5], ['A4', 1.5, 0.5, 0.8], ['D5', 2, 0.5], ['A4', 2.5, 0.5, 0.8], ['F#4', 3, 0.5], ['A4', 3.5, 0.5, 0.8]] },
  { chord: 'G', melody: [['G4', 1, 0.5], ['B4', 1.5, 0.5, 0.8], ['D5', 2, 0.5], ['B4', 2.5, 0.5, 0.8], ['G4', 3, 0.5], ['B4', 3.5, 0.5, 0.8]] },
  { chord: 'A', melody: [['A4', 1, 0.5], ['C#5', 1.5, 0.5, 0.8], ['E5', 2, 0.5, 0.9], ['E5', 2.5, 0.5, 0.7]] },
]

const bars = []
const set = (n, b) => { bars[n - 1] = { ...b } }
const N = barAt(duration) + 1
for (let n = 1; n <= N; n++) set(n, { pad: false, harp: false, bass: false })

const walk0 = Math.max(2, barAt(sec(act.walk_in))) // after the held opening, as they start walking
const run0 = barAt(sec(act.burst))
const stopBar = barAt(tStop)
for (let n = walk0, i = 0; n < run0; n++, i++) set(n, { ...(i < 4 ? A : B)[i % 4], level: 0.85, padLevel: 0.8 })
for (let n = run0, i = 0; n <= stopBar; n++, i++) set(n, { ...RUN[Math.min(i, 2)], level: 1.0, harp: 'half', bass: false })
// stop dead: the last run bar ends on the beat where he stops
{
  const b = bars[stopBar - 1]
  const cut = (tStop - (start + (stopBar - 1) * BAR)) / beat + 1
  b.melody = b.melody.filter(([, bt]) => bt < cut - 0.05)
  b.harp = false
}
// the noticing: one soft held chord, a far bell now and then
const held1 = barAt(sec(act.turn_round))
const s7 = barAt(sec(act.wave) - 2.5)
for (let n = held1; n < s7; n++) set(n, { chord: n % 4 < 2 ? 'D' : 'G/D', pad: true, padLevel: 0.75, harp: false, bass: false, melody: [], bells: (n - held1) % 3 === 0 ? [['A5', 1, 0.35, 1.4]] : [] })
// step... tap: sparse plucks on the slow rhythm
const silence0 = barAt(sec(cues.silences[0].first))
for (let n = s7, i = 0; n < silence0; n++, i++) set(n, { chord: ['D', 'G', 'D', 'A'][i % 4], harp: 'down', bass: false, pad: true, padLevel: 0.6, level: 0.7, melody: [[['A4', 'B4', 'A4', 'E4'][i % 4], 1, 1, 0.55], [['F#4', 'G4', 'F#4', 'C#4'][i % 4], 2.5, 1, 0.45]] })
// near-silence: nothing until the hands join (bar 24)
// together: the refrain, slow and warm
const top0 = barAt(sec(act.reach_top) - 2.5)
for (let n = 24, i = 0; n < top0; n++, i++) set(n, { ...R[i % 8], level: i < 1 ? 0.8 : 0.9, padLevel: 1.0 })
// the top: opens up softly
const rest0 = barAt(sec(act.sigh) - 2.0)
for (let n = top0, i = 0; n < rest0; n++, i++) set(n, { ...B[i % 4], level: 1.05, padLevel: 1.2, bells: [['D6', 1, 0.3, 1.2], ['A5', 2.5, 0.25, 1.0]] })
// rest: the tune very soft, on a single string
const lastBar = barAt(tLast)
for (let n = rest0, i = 0; n < lastBar; n++, i++) set(n, { ...R[i % 8], harp: false, bass: false, double: false, level: 0.6, padLevel: 0.55 })
// the last note lands on the closing picture and rings out
{
  const bt = (tLast - (start + (lastBar - 1) * BAR)) / beat + 1
  set(lastBar, { chord: 'D', harp: false, bass: false, pad: true, padLevel: 0.5, hold: 3, melody: [['D5', bt, 6, 0.7]], bells: [['D6', bt, 0.25, 2.0]] })
}

export default {
  beat,
  start,
  duration,
  seed: 4,
  chords: CHORDS,
  fadeIn: 0.05,
  fadeOut: 4.0,
  mix: { bed: -8, pad: -14, low: -11, bells: -10, reverb: -9 },
  bars,
}
