// A04 "Slow, Slow, Together": the film's sound, made in code from the timing file (docs/film/a04/cues.json).
//   node src/studio3d/films/a04/sound.mjs --out FILE.wav [--music FILE.wav]
// Three layers: ambience (birds, wind), foley (every footstep and stick tap computed from the walks, and one sound
// for every key action), music (studio/scripts/music.mjs with the score studio/scripts/scores/a04.mjs).
// Effects come from src/audio/sfx.ts; one extra effect lives here: a soft breath (no voice: it is air, not a word).
// The mix is brought to -16 LUFS (BS.1770, src/audio/mix.ts) with sample peaks kept under -2.5 dBFS, so the true
// peak after encoding stays at or under -1.5 dBTP. Frame N of the film starts at (N - 1) / 24 s.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = resolve(HERE, '../../../..')
const { SFX, SR } = await import(pathToFileURL(resolve(REPO, 'src/audio/sfx.ts')).href)
const { loudness, wav } = await import(pathToFileURL(resolve(REPO, 'src/audio/mix.ts')).href)

const arg = Object.fromEntries(process.argv.slice(2).map((a, i, all) => (a.startsWith('--') ? [a.slice(2), all[i + 1]] : [])).filter((p) => p.length))
if (!arg.out) throw new Error('usage: node sound.mjs --out FILE.wav [--music FILE.wav]')
const cues = JSON.parse(readFileSync(resolve(REPO, 'docs/film/a04/cues.json'), 'utf8'))
const FPS = cues.fps
const sec = (f) => (f - 1) / FPS
const DUR = cues.frames / FPS
const N = Math.round(DUR * SR)

// ---------------------------------------------------------------- music
const musicFile = arg.music ?? resolve(dirname(resolve(arg.out)), 'music.wav')
if (!arg.music) execFileSync('node', [resolve(REPO, 'studio/scripts/music.mjs'), 'a04', `--out=${musicFile}`], { stdio: 'inherit' })
function readWav(file) {
  const b = readFileSync(file)
  let p = 12
  let fmt = null
  while (p < b.length) {
    const id = b.toString('ascii', p, p + 4)
    const size = b.readUInt32LE(p + 4)
    if (id === 'fmt ') fmt = { ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) }
    if (id === 'data') {
      const n = size / (fmt.ch * 2)
      const L = new Float32Array(n)
      const R = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        L[i] = b.readInt16LE(p + 8 + i * fmt.ch * 2) / 32768
        R[i] = fmt.ch > 1 ? b.readInt16LE(p + 10 + i * fmt.ch * 2) / 32768 : L[i]
      }
      if (fmt.sr !== SR) throw new Error(`${file}: ${fmt.sr} Hz, expected ${SR}`)
      return [L, R]
    }
    p += 8 + size + (size % 2)
  }
  throw new Error(`${file}: no data`)
}
const music = readWav(musicFile)

// ---------------------------------------------------------------- effects
function rng(seed) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
/** A soft breath out (a sigh without a voice): filtered noise that swells and falls. */
function breath(o = {}) {
  const d = o.dur ?? 1.4
  const r = rng(o.seed ?? 31)
  const n = Math.round(d * SR)
  const out = new Float32Array(n)
  let lo = 0
  let band = 0
  const fc = 900 * (o.pitch ?? 1)
  const f = 2 * Math.sin((Math.PI * fc) / SR)
  for (let i = 0; i < n; i++) {
    const u = i / n
    const env = Math.sin(Math.PI * Math.min(1, u * 1.6)) ** 1.5 * (1 - u) ** 0.6
    const x = r() * 2 - 1
    const hi = x - lo - 0.7 * band
    band += f * hi
    lo += f * band
    out[i] = (band * 0.8 + x * 0.06) * env
  }
  let m = 1e-9
  for (const v of out) m = Math.max(m, Math.abs(v))
  for (let i = 0; i < n; i++) out[i] *= 0.8 / m
  return out
}
function make(s, seed) {
  const o = { seed, ...s }
  if (s.name === 'breath') return breath(o)
  if (!SFX[s.name]) throw new Error(`no effect ${s.name}`)
  return SFX[s.name](o)
}

const bus = () => [new Float32Array(N), new Float32Array(N)]
const amb = bus()
const fol = bus()
function place(b, x, t, gain, pan = 0) {
  const s0 = Math.round(t * SR)
  const a = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4
  for (let i = 0; i < x.length; i++) {
    const j = s0 + i
    if (j < 0) continue
    if (j >= N) break
    b[0][j] += x[i] * Math.cos(a) * gain
    b[1][j] += x[i] * Math.sin(a) * gain
  }
}

// walkers' sounds sit a little left or right of centre so the two sets of steps are told apart
const panOf = (id) => (id.includes('-sami-') ? -0.15 : id.includes('-grandpa-') ? 0.12 : 0)
let k = 0
const keyTimes = []
for (const s of cues.sounds) {
  k++
  if (!s.sfx) continue
  const g = s.sfx.gain ?? 0.5
  if (s.first !== undefined) {
    // a lasting bed: overlapping 6 s breaths of wind, or 8 s stretches of birds, across the whole stretch
    const t0 = sec(s.first)
    const t1 = sec(s.last) + 1 / FPS
    const seg = s.sfx.name === 'birds' ? 8 : s.sfx.name === 'bee' ? 4 : 6
    const hop = s.sfx.name === 'birds' ? 7.5 : seg / 2
    let i = 0
    for (let t = t0 - (s.sfx.name === 'wind' ? hop : 0); t < t1; t += hop, i++) {
      const x = make({ ...s.sfx, dur: seg }, 1000 + k * 37 + i)
      const len = Math.min(x.length, Math.round((t1 - t) * SR))
      const y = x.subarray(0, Math.max(0, len))
      place(amb, y, t, g, s.sfx.name === 'birds' ? (i % 2 ? 0.35 : -0.3) : (i % 2 ? 0.15 : -0.15))
    }
  } else {
    const t = sec(s.frame)
    const target = s.layer === 'ambience' ? amb : fol
    place(target, make(s.sfx, 2000 + k * 13), t, g, s.sfx.pan ?? panOf(s.id))
    if (s.for) keyTimes.push(t)
  }
}

// ---------------------------------------------------------------- music level, ducking and the near-silence
const env = new Float32Array(N).fill(1)
for (const t of keyTimes) {        // the music dips a little (-3 dB) under each key sound
  const a = Math.round((t - 0.15) * SR)
  const b = Math.round((t + 0.6) * SR)
  for (let i = Math.max(0, a - 2400); i < Math.min(N, b + 9600); i++) {
    const w = i < a ? (i - (a - 2400)) / 2400 : i > b ? 1 - (i - b) / 9600 : 1
    env[i] = Math.min(env[i], 1 - 0.29 * w)
  }
}
const quiet = new Float32Array(N).fill(1)   // ambience drops in the near-silence before the turn
for (const s of cues.silences) {
  const a = Math.round(sec(s.first) * SR)
  const b = Math.round(sec(s.last + 1) * SR)
  const ramp = Math.round(0.4 * SR)
  for (let i = Math.max(0, a - ramp); i < Math.min(N, b + ramp); i++) {
    const w = i < a ? (i - (a - ramp)) / ramp : i > b ? 1 - (i - b) / ramp : 1
    quiet[i] = Math.min(quiet[i], 1 - 0.65 * w)
  }
}
const MUSIC_GAIN = 0.62
const L = new Float32Array(N)
const R = new Float32Array(N)
for (let i = 0; i < N; i++) {
  const m = i < music[0].length ? 1 : 0
  L[i] = amb[0][i] * quiet[i] + fol[0][i] + (m ? music[0][i] : 0) * MUSIC_GAIN * env[i]
  R[i] = amb[1][i] * quiet[i] + fol[1][i] + (m ? music[1][i] : 0) * MUSIC_GAIN * env[i]
}
// the last 1.5 s fade with the picture
const fo = Math.round(1.0 * SR)
for (let i = N - fo; i < N; i++) {
  const g = 0.5 - 0.5 * Math.cos((Math.PI * (N - i)) / fo)
  L[i] *= g
  R[i] *= g
}

// ---------------------------------------------------------------- loudness and a true-peak limiter
/** Peak of each sample including the peaks between samples (4x oversampling, 16-tap windowed sinc). */
function truePeak(x) {
  const out = new Float32Array(x.length)
  const taps = 8
  const h = []
  for (let ph = 1; ph < 4; ph++) {
    const row = []
    for (let k = -taps + 1; k <= taps; k++) {
      const t = k - ph / 4
      const sinc = Math.sin(Math.PI * t) / (Math.PI * t)
      const w = 0.5 + 0.5 * Math.cos((Math.PI * t) / taps)
      row.push(sinc * w)
    }
    h.push(row)
  }
  for (let i = 0; i < x.length; i++) {
    let m = Math.abs(x[i])
    for (const row of h) {
      let v = 0
      for (let k = -taps + 1, j = 0; k <= taps; k++, j++) {
        const n = i + k
        if (n >= 0 && n < x.length) v += x[n] * row[j]
      }
      m = Math.max(m, Math.abs(v))
    }
    out[i] = m
  }
  return out
}
const TP_CEIL = Math.pow(10, -2.0 / 20)
let gain = Math.pow(10, (-16 - loudness(L, R)) / 20)
for (let pass = 0; pass < 3; pass++) {
  for (let i = 0; i < N; i++) { L[i] *= gain; R[i] *= gain }
  const pl = truePeak(L)
  const pr = truePeak(R)
  // wanted gain per sample, then a look-ahead minimum (6 ms) and a smooth release (120 ms)
  const want = new Float32Array(N)
  for (let i = 0; i < N; i++) want[i] = Math.min(1, TP_CEIL / Math.max(pl[i], pr[i], 1e-9))
  const look = Math.round(0.006 * SR)
  const g = new Float32Array(N)
  const rel = Math.exp(-1 / (0.12 * SR))
  let cur = 1
  for (let i = N - 1; i >= 0; i--) want[i] = Math.min(want[i], i + 1 < N ? want[i + 1] + (1 - want[i + 1]) * (1 / look) : 1)
  for (let i = 0; i < N; i++) {
    cur = want[i] < cur ? want[i] : 1 - (1 - cur) * rel
    cur = Math.min(cur, 1)
    g[i] = Math.min(cur, want[i])
  }
  for (let i = 0; i < N; i++) { L[i] *= g[i]; R[i] *= g[i] }
  gain = Math.pow(10, (-16 - loudness(L, R)) / 20)
  if (Math.abs(20 * Math.log10(gain)) < 0.05) break
}
let peak = 0
const tpl = truePeak(L)
const tpr = truePeak(R)
for (let i = 0; i < N; i++) peak = Math.max(peak, tpl[i], tpr[i])
const after = loudness(L, R)
mkdirSync(dirname(resolve(arg.out)), { recursive: true })
writeFileSync(resolve(arg.out), wav(L, R))
console.log(`sound: ${resolve(arg.out)} · ${DUR.toFixed(2)} s · ${N} samples · ${after.toFixed(2)} LUFS · true peak ${(20 * Math.log10(peak)).toFixed(2)} dBTP (4x) · ${cues.sounds.filter((s) => s.sfx).length} effects`)
